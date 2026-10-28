/**
 * PRÜFI — ASSESSMENT ENGINE
 *
 * RESPONSIBILITY
 *
 * The assessment engine determines what a learner's response
 * demonstrates about their performance on a specific exercise.
 *
 *
 * FLOW
 *
 *   Runtime
 *      ↓
 *   LearnerResponse
 *      ↓
 *   Response Engine
 *      ↓
 *   Assessment Engine
 *      ↓
 *   ExerciseResult
 *      ↓
 *   Progression
 *
 *
 * DOES NOT:
 *
 *   - control runtime position
 *   - generate exercises
 *   - choose the next curriculum day
 *   - permanently modify learner state
 *   - perform OCR itself
 *   - perform speech-to-text itself
 *
 *
 * It evaluates evidence supplied by the response-processing layer.
 */


/* ============================================================
 * IMPORTS
 * ============================================================
 */

import {
  isStructuredComprehensionExercise,
} from "./exercise-types";

import type {
  Exercise,
  LearnerResponse,
  ExerciseResult,
  ExerciseEvidence,
  DiagnosticSignal,
  PerformanceLevel,
} from "./exercise-types";


/* ============================================================
 * TYPES
 * ============================================================
 */

export type AssessmentInput = {

  exercise: Exercise;

  response: LearnerResponse;

  /**
   * Optional output from response-engine.ts.
   *
   * Voice:
   *   transcript
   *
   * Image:
   *   extractedText
   */

  processed?: {

    transcript?: string;

    extractedText?: string;

    normalizedText?: string;
  };
};


export type AssessmentConfig = {

  /**
   * Whether this exercise should contribute evidence
   * to learner state.
   */

  contributesToLearnerState: boolean;

  /**
   * Optional maximum number of evidence signals produced.
   */

  maxSignals?: number;
};


/* ============================================================
 * MAIN ASSESSMENT FUNCTION
 * ============================================================
 */

export function assessResponse(
  input: AssessmentInput
): ExerciseResult {

  const {
    exercise,
    response,
    processed,
  } = input;


  /* ----------------------------------------------------------
   * Determine assessment configuration
   * ----------------------------------------------------------
   */

  const config: AssessmentConfig = {

    contributesToLearnerState:
      exercise.assessment
        ?.contributesToLearnerState ??
      true,

    maxSignals:
      exercise.assessment
        ?.signals.length ??
      20,
  };


  /* ----------------------------------------------------------
   * No-response exercise
   * ----------------------------------------------------------
   */

  if (
    response.type === "none"
  ) {

    return assessNoResponse(
      exercise
    );
  }


  /* ----------------------------------------------------------
   * Objective responses
   * ----------------------------------------------------------
   */

  if (
    response.type === "choice" ||
    response.type === "multi-select" ||
    response.type === "true-false"
  ) {

    return assessObjectiveResponse(
      exercise,
      response
    );
  }


  /* ----------------------------------------------------------
   * Text response
   * ----------------------------------------------------------
   */

  if (
  isStructuredComprehensionExercise(exercise)
) {

  return assessReadingResponse(
    exercise,
    response,
    config
  );
}
  if (
    response.type === "text"
  ) {

    return assessTextResponse(
      exercise,
      response,
      processed,
      config
    );
  }


  /* ----------------------------------------------------------
   * Image response
   * ----------------------------------------------------------
   *
   * The Response Engine should already have extracted
   * the learner's writing from the image.
   */

  if (
    response.type === "image"
  ) {

    return assessImageResponse(
      exercise,
      response,
      processed,
      config
    );
  }


  /* ----------------------------------------------------------
   * Voice response
   * ----------------------------------------------------------
   *
   * The Response Engine should already have supplied
   * the transcript and any available speech evidence.
   */

  if (
    response.type === "voice"
  ) {

    return assessVoiceResponse(
      exercise,
      response,
      processed,
      config
    );
  }


  /*
   * Safe fallback.
   */

  return {

    exerciseId:
      exercise.id,

    responseType:
      response.type,

    completed:
      true,

    evidence: [],

    nextAction:
      "continue",
  };
}


/* ============================================================
 * OBJECTIVE ASSESSMENT
 * ============================================================
 *
 * Used for:
 *
 *   choice
 *   multi-select
 *   true-false
 *
 * The Exercise contract intentionally does not contain
 * a universal "correctAnswer" field.
 *
 * Therefore this engine supports answer metadata when
 * curriculum exercises provide it, without changing the
 * central contract.
 */

function assessObjectiveResponse(
  exercise: Exercise,
  response: LearnerResponse
): ExerciseResult {

  const answerData =
    getAnswerData(
      exercise
    );


  if (
    answerData === undefined
  ) {

    /*
     * No answer key means we cannot honestly determine
     * objective correctness here.
     */

    return {

      exerciseId:
        exercise.id,

      responseType:
        response.type,

      completed:
        true,

      evidence:
        buildEvidence(
          exercise,
          "developing",
          "Objective response recorded; no answer key available."
        ),

      nextAction:
        "continue",
    };
  }


  const correct =
    compareAnswers(
      response.value,
      answerData
    );


  const performance:
    PerformanceLevel =
      correct
        ? "strong"
        : "weak";


  return {

    exerciseId:
      exercise.id,

    responseType:
      response.type,

    completed:
      true,

    correct,

    score:
      correct
        ? 1
        : 0,

    evidence:
      buildEvidence(
        exercise,
        performance,
        correct
          ? "Response matches the expected answer."
          : "Response does not match the expected answer."
      ),

    feedback:
      correct
        ? undefined
        : "Schau dir die Aufgabe noch einmal an.",

    nextAction:
      correct
        ? "continue"
        : getIncorrectAction(
            exercise
          ),
  };
}

/* ============================================================
 * READING ASSESSMENT
 * ============================================================
 *
 * A reading exercise may contain several questions with
 * different answer types.
 *
 * The overall response is structured by question ID.
 *
 * Example:
 *
 * {
 *   "reading-1": "option-3",
 *   "reading-2": "option-2",
 *   "reading-3": "option-3",
 *   "reading-4": "option-3",
 *   "reading-5": "Verkehr und Konsum"
 * }
 *
 * ============================================================
 */

function assessReadingResponse(
  exercise: Exercise,
  response: LearnerResponse,
  config: AssessmentConfig
): ExerciseResult {

  if (
    !isRecord(response.value)
  ) {

    return {

      exerciseId:
        exercise.id,

      responseType:
        response.type,

      completed:
        false,

      evidence: [],

      nextAction:
        "retry",
    };
  }


  const content =
    exercise.content;

  const taskLabel =
    exercise.type === "listening"
      ? "Höraufgabe"
      : "Leseaufgabe";

  if (
    !isRecord(content) ||
    !Array.isArray(content.questions)
  ) {

    return {

      exerciseId:
        exercise.id,

      responseType:
        response.type,

      completed:
        false,

      evidence: [],

      feedback:
        `Die ${taskLabel} konnte nicht ausgewertet werden.`,

      nextAction:
        "retry",
    };
  }


  const questions =
    content.questions;


  let answered = 0;
  let correct = 0;


  for (
    const question
    of questions
  ) {

    if (
      !isRecord(question) ||
      typeof question.id !== "string"
    ) {

      continue;
    }


    const answer =
      response.value[
        question.id
      ];


    if (
      isEmptyResponse(answer)
    ) {

      continue;
    }


    answered++;


    /*
     * Only questions with an answer key can currently
     * be assessed objectively.
     */

    const answerKey =
      getQuestionAnswer(
        question
      );


    if (
      answerKey === undefined
    ) {

      continue;
    }


    if (
      compareAnswers(
        answer,
        answerKey
      )
    ) {

      correct++;
    }
  }


  /*
   * The learner must answer the complete reading task.
   */

  const completed =
    answered === questions.length;

  const lessonMeta = exercise as Exercise & {
    recordOnly?: boolean;
    neutralFeedback?: string;
  };

  if (
    lessonMeta.recordOnly &&
    completed
  ) {
    return {
      exerciseId: exercise.id,
      responseType: response.type,
      completed: true,
      evidence: [],
      feedback: "Deine Auswahl ist gespeichert.",
      nextAction: "continue",
    };
  }


  if (
    !completed
  ) {

    return {

      exerciseId:
        exercise.id,

      responseType:
        response.type,

      completed:
        false,

      evidence: [],

      feedback:
        `Bitte beantworte alle Fragen der ${taskLabel}.`,

      nextAction:
        "retry",
    };
  }


  /*
   * Calculate objective performance where answer keys
   * are available.
   */

  const questionsWithKeys =
    questions.filter(
     question =>
       isRecord(question) &&
        getQuestionAnswer(
          question
        ) !== undefined
    );


  //const keyCount =
   // questionsWithKeys.length;


  //const score =
    //keyCount > 0
     // ? correct / keyCount
      //: undefined;

    
  const keyCount = questionsWithKeys.length;

  // Every reading question must have an answer key.
  // Never report a partial score as a complete assessment.
  if (keyCount !== questions.length) {
    return {
      exerciseId: exercise.id,
      responseType: response.type,
      completed: false,
      evidence: [],
      feedback:
        `Diese ${taskLabel} ist noch nicht vollständig für eine objektive Bewertung eingerichtet.`,
      nextAction: "retry",
    };
  }

  const score = correct / keyCount;
  


  const performance:
    PerformanceLevel =
      score === undefined
        ? "developing"
        : score >= 0.8
          ? "strong"
          : score >= 0.5
            ? "developing"
            : "weak";


  const signals =
    config.contributesToLearnerState
      ? exercise.assessment?.signals ?? []
      : [];


  return {

    exerciseId:
      exercise.id,

    responseType:
      response.type,

    completed:
      true,

    correct:
      score !== undefined
        ? correct === keyCount
        : undefined,

    score,

    evidence:
      signals
        .slice(
          0,
          config.maxSignals
        )
        .map(
          signal =>
            createEvidence(
              signal,
              performance,
              score !== undefined
                ? 0.9
                : 0.5,
              score !== undefined
                ? `Reading performance: ${correct}/${keyCount} objectively assessed questions correct.`
                : "Reading response recorded; no complete answer key available."
            )
        ),

    feedback:
      lessonMeta.neutralFeedback ??
      "Die passende Antwort steht auf der nächsten Seite.",

    nextAction:
      "continue",
  };
}

/* ============================================================
 * TEXT ASSESSMENT
 * ============================================================
 *
 * Text assessment deliberately does not pretend to perform
 * sophisticated German evaluation without an assessment
 * provider.
 *
 * It prepares the response for that layer.
 */

function assessTextResponse(
  exercise: Exercise,
  response: LearnerResponse,
  processed:
    AssessmentInput["processed"],
  config: AssessmentConfig
): ExerciseResult {

  const text =
    processed?.normalizedText ??
    processed?.extractedText ??
    (
      typeof response.value === "string"
        ? response.value
        : ""
    );


  const completed =
    text.trim().length > 0;


  if (
    !completed
  ) {

    return {

      exerciseId:
        exercise.id,

      responseType:
        response.type,

      completed:
        false,

      evidence: [],

      nextAction:
        "retry",
    };
  }


  /*
   * At this stage we can establish completion and basic
   * evidence. Detailed grammar/lexical evaluation belongs
   * to the language assessment provider.
   */

  const signals =
    config.contributesToLearnerState
      ? exercise.assessment?.signals ?? []
      : [];


  return {

    exerciseId:
      exercise.id,

    responseType:
      response.type,

    completed:
      true,

    evidence:
      signals
        .slice(
          0,
          config.maxSignals
        )
        .map(
          signal =>
            createEvidence(
              signal,
              "developing",
              0.5,
              "Written response requires language assessment."
            )
        ),

    nextAction:
      "continue",
  };
}


/* ============================================================
 * IMAGE ASSESSMENT
 * ============================================================
 *
 * Typical flow:
 *
 *   image
 *     ↓
 *   quality check
 *     ↓
 *   OCR / vision
 *     ↓
 *   extracted text
 *     ↓
 *   language assessment
 *
 * This function evaluates the evidence that was already
 * extracted by the Response Engine.
 */

function assessImageResponse(
  exercise: Exercise,
  response: LearnerResponse,
  processed:
    AssessmentInput["processed"],
  config: AssessmentConfig
): ExerciseResult {

  const extractedText =
    processed?.extractedText ??
    "";


  if (
    extractedText.trim().length === 0
  ) {

    return {

      exerciseId:
        exercise.id,

      responseType:
        response.type,

      completed:
        false,

      evidence: [],

      feedback:
        "Das Bild konnte noch nicht ausreichend gelesen werden.",

      nextAction:
        "retry",
    };
  }


  const signals =
    config.contributesToLearnerState
      ? exercise.assessment?.signals ?? []
      : [];


  return {

    exerciseId:
      exercise.id,

    responseType:
      response.type,

    completed:
      true,

    processed: {

      extractedText,
    },

    evidence:
      signals
        .slice(
          0,
          config.maxSignals
        )
        .map(
          signal =>
            createEvidence(
              signal,
              "developing",
              0.5,
              "Image text extracted; language assessment pending."
            )
        ),

    nextAction:
      "continue",
  };
}


/* ============================================================
 * VOICE ASSESSMENT
 * ============================================================
 *
 * Typical flow:
 *
 *   voice note
 *       ↓
 *   quality check
 *       ↓
 *   speech-to-text
 *       ↓
 *   language analysis
 *       ↓
 *   fluency analysis
 *       ↓
 *   pronunciation analysis
 *
 * The Assessment Engine consumes the resulting evidence.
 */

function assessVoiceResponse(
  exercise: Exercise,
  response: LearnerResponse,
  processed:
    AssessmentInput["processed"],
  config: AssessmentConfig
): ExerciseResult {

  const transcript =
    processed?.transcript ??
    "";


  if (
    transcript.trim().length === 0
  ) {

    return {

      exerciseId:
        exercise.id,

      responseType:
        response.type,

      completed:
        false,

      evidence: [],

      feedback:
        "Die Sprachaufnahme konnte noch nicht verarbeitet werden.",

      nextAction:
        "retry",
    };
  }


  const signals =
    config.contributesToLearnerState
      ? exercise.assessment?.signals ?? []
      : [];


  return {

    exerciseId:
      exercise.id,

    responseType:
      response.type,

    completed:
      true,

    processed: {

      transcript,
    },

    evidence:
      signals
        .slice(
          0,
          config.maxSignals
        )
        .map(
          signal =>
            createEvidence(
              signal,
              "developing",
              0.5,
              "Voice response transcribed; speech assessment pending."
            )
        ),

    nextAction:
      "continue",
  };
}


/* ============================================================
 * NO RESPONSE
 * ============================================================
 */

function assessNoResponse(
  exercise: Exercise
): ExerciseResult {

  return {

    exerciseId:
      exercise.id,

    responseType:
      "none",

    completed:
      true,

    evidence: [],

    nextAction:
      "continue",
  };
}


/* ============================================================
 * EVIDENCE
 * ============================================================
 */

function buildEvidence(
  exercise: Exercise,
  performance: PerformanceLevel,
  note: string
): ExerciseEvidence[] {

  const signals =
    exercise.assessment?.signals ??
    [];


  return signals.map(
    signal =>
      createEvidence(
        signal,
        performance,
        1,
        note
      )
  );
}

/* ============================================================
 * GENERIC HELPERS
 * ============================================================
 */

function isRecord(
  value: unknown
): value is Record<string, unknown> {

  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}


function isEmptyResponse(
  value: unknown
): boolean {

  if (
    value === null ||
    value === undefined
  ) {
    return true;
  }

  if (
    typeof value === "string"
  ) {
    return value.trim().length === 0;
  }

  if (
    Array.isArray(value)
  ) {
    return value.length === 0;
  }

  return false;
}


/* ============================================================
 * READING QUESTION ANSWER
 * ============================================================
 */

function getQuestionAnswer(
  question: unknown
): unknown {

  if (
    !isRecord(question)
  ) {
    return undefined;
  }

  if (
    "correctAnswer" in question
  ) {
    return question.correctAnswer;
  }

  if (
    "answer" in question
  ) {
    return question.answer;
  }

  return undefined;
}

function createEvidence(
  signal: DiagnosticSignal,
  performance: PerformanceLevel,
  confidence: number,
  note?: string
): ExerciseEvidence {

  return {

    signal,

    performance,

    confidence,

    note,
  };
}


/* ============================================================
 * INCORRECT ACTION
 * ============================================================
 */

function getIncorrectAction(
  exercise: Exercise
): ExerciseResult["nextAction"] {

  /* ----------------------------------------------------------
   * Explicit retry configuration
   * ----------------------------------------------------------
   */

  if (
    exercise.feedback?.allowRetry === true
  ) {
    return "retry";
  }


  /* ----------------------------------------------------------
   * Curriculum transition
   * ----------------------------------------------------------
   */

  const transition =
    exercise.transitions?.find(
      item =>
        item.on === "incorrect"
    );


  if (transition) {

    /*
     * "end_session" belongs to runtime/session lifecycle.
     *
     * Assessment must never return it as an ExerciseResult.
     */

    if (
      transition.action ===
      "end_session"
    ) {
      return "complete_block";
    }


    return transition.action;
  }


  /* ----------------------------------------------------------
   * Default
   * ----------------------------------------------------------
   */

  return "continue";
}
/* ============================================================
 * ANSWER DATA
 * ============================================================
 *
 * The existing Exercise contract intentionally doesn't force
 * an answer-key field.
 *
 * This adapter allows curriculum exercises to carry one
 * without polluting the core contract.
 */

function getAnswerData(
  exercise: Exercise
): unknown {

  const data =
    exercise as Exercise & {
      answer?: unknown;

      correctAnswer?: unknown;
    };


  if (
    "answer" in data
  ) {

    return data.answer;
  }


  if (
    "correctAnswer" in data
  ) {

    return data.correctAnswer;
  }


  return undefined;
}


/* ============================================================
 * ANSWER COMPARISON
 * ============================================================
 */

function compareAnswers(
  actual: unknown,
  expected: unknown
): boolean {

  /*
   * Multi-select.
   */

  if (
    Array.isArray(actual) &&
    Array.isArray(expected)
  ) {

    const a =
      actual
        .map(String)
        .sort();

    const e =
      expected
        .map(String)
        .sort();


    return (
      JSON.stringify(a) ===
      JSON.stringify(e)
    );
  }


  /*
   * Strings.
   */

  if (
    typeof actual === "string" &&
    typeof expected === "string"
  ) {

    return (
      actual.trim().toLowerCase() ===
      expected.trim().toLowerCase()
    );
  }


  return (
    actual === expected
  );
}