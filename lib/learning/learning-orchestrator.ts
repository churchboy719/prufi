/**
 * PRÜFI — LEARNING ORCHESTRATOR
 *
 * RESPONSIBILITY
 *
 * Coordinates the learning pipeline.
 *
 * Runtime
 *    ↓
 * LearnerResponse
 *    ↓
 * Response Engine
 *    ↓
 * Assessment Engine
 *    ↓
 * Learner State
 *    ↓
 * Progression Engine
 *    ↓
 * Runtime
 *
 * The orchestrator coordinates these layers.
 *
 * It does NOT:
 *
 *   - evaluate German itself
 *   - generate exercises
 *   - control curriculum navigation
 *   - perform OCR
 *   - perform speech-to-text
 *   - decide long-term progression itself
 */


/* ============================================================
 * IMPORTS
 * ============================================================
 */

import { prisma } from "../db/prisma";

import {
  getRuntime,
  submitResponse as submitRuntimeResponse,
  processExerciseResult,
  advanceRuntime,
  recoverFromAssessmentFailure,
  chooseCompletionPath,
  rememberLearnerSelection,
} from "./runtime-engine";

import {
  processResponse,
  getExerciseForSession,
} from "./response-engine";

import {
  assessResponse,
} from "./assessment-engine";

import {
  updateLearnerState,
} from "./learner-state";

import {
  determineProgression,
  recordProgression,
} from "./progression-engine";

import {
  isStructuredComprehensionExercise,
} from "./exercise-types";

import type {
  LearnerResponse,
  ExerciseResult,
} from "./exercise-types";

import {
  assessOpenTextWithAI,
} from "./ai-language-assessment";


/* ============================================================
 * TYPES
 * ============================================================
 */

export type LearningPipelineResult = {

  sessionId:
    string;

  status:
    string;

  runtime:
    Awaited<
      ReturnType<
        typeof getRuntime
      >
    >;

    attemptId?: string;

  assessment?:
    ExerciseResult;

  progression?:
    Awaited<
      ReturnType<
        typeof determineProgression
      >
    >;
};


/* ============================================================
 * START / RESUME SESSION
 * ============================================================
 */

export async function startLearningSession(
  sessionId:
    string
) {

  return getRuntime(
    sessionId
  );
}


/* ============================================================
 * SUBMIT LEARNER RESPONSE
 * ============================================================
 *
 * Main learning pipeline.
 */

export async function submitLearningResponse(
  response:
    LearnerResponse
): Promise<
  LearningPipelineResult
> {

  /* ----------------------------------------------------------
   * 1. Load session
   * ----------------------------------------------------------
   */

  const session =
    await prisma.learningSession.findUnique({

      where: {
        id:
          response.sessionId,
      },
    });


  if (!session) {

    throw new Error(
      "Learning session not found."
    );
  }


  /* ----------------------------------------------------------
   * 2. Runtime validation
   *
   * Runtime verifies that the learner is responding to the
   * exercise currently displayed.
   *
   * Runtime does NOT assess the response.
   * ----------------------------------------------------------
   */

  const runtimeSubmission =
    await submitRuntimeResponse(
      response
    );


  if (
    !runtimeSubmission.exercise
  ) {

    throw new Error(
      "Current runtime position does not contain an exercise."
    );
  }


  /* ----------------------------------------------------------
   * 3. Response processing
   *
   * This is where:
   *
   *   text normalization
   *   speech-to-text
   *   image text extraction
   *   other response preparation
   *
   * belongs.
   * ----------------------------------------------------------
   */

  const processedResponse =
    await processResponse(
      response
    );


  /* ----------------------------------------------------------
   * 4. Assessment
   *
   * IMPORTANT:
   *
   * assessResponse() is synchronous in the current
   * assessment-engine.ts.
   *
   * It expects:
   *
   *   exercise
   *   response
   *   processed
   * ----------------------------------------------------------
   */

  

let assessment: ExerciseResult;

const requiresAiAssessment =
  response.type === "text" &&
  !isStructuredComprehensionExercise(
    runtimeSubmission.exercise
  );

if (requiresAiAssessment) {
  try {
    assessment = await assessOpenTextWithAI({
      exercise: runtimeSubmission.exercise,
      response,
    });

    assessment = {
      ...assessment,
      assessmentStatus: "assessed",
      assessmentMethod: "ai",
    };
 
} catch (error) {
  console.error(
    "PRÜFI AI assessment unavailable:",
    error
  );

  // Preserve the saved attempt without inventing an assessment.
  const runtime = await recoverFromAssessmentFailure(
    session.id
  );

  return {
    sessionId: session.id,
    attemptId: processedResponse.attemptId,
    status: runtime.status,
    runtime,
    assessment: {
      exerciseId: response.exerciseId,
      responseType: response.type,
      completed: false,
      evidence: [],
      feedback:
        "Die Sprachbewertung ist momentan nicht verfügbar. " +
        "Deine Antwort wurde gespeichert, aber noch nicht bewertet. " +
        "Bitte versuche es später erneut.",
      nextAction: "continue",
      assessmentStatus: "unavailable",
    },
  };
}

} else {
  assessment = assessResponse({
    exercise: runtimeSubmission.exercise,
    response,
    processed: normalizeProcessedResponse(
      processedResponse
    ),
  });

  assessment = {
    ...assessment,
    assessmentStatus: "assessed",
    assessmentMethod: "deterministic",
  };
}


  /* ----------------------------------------------------------
   * 5. Persist AssessmentResult
   *
   * ExerciseResult itself does NOT contain assessmentResultId.
   *
   * The database ID stays here in the orchestration layer.
   * ----------------------------------------------------------
   */

  
  const attemptId = processedResponse.attemptId;

  let assessmentResultId: string | undefined;

  const assessmentResult =
    await prisma.assessmentResult.upsert({
      where: {
        attemptId,
      },

      create: {
        learnerId: session.learnerId,
        attemptId,

        score: assessment.score ?? 0,

        passed: assessment.correct === true,

        mastery: isMastery(assessment),

        feedback: normalizeFeedback(
          assessment.feedback
        ),

        details: buildAssessmentDetails(
          assessment
        ),
      },

      update: {
        score: assessment.score ?? 0,

        passed: assessment.correct === true,

        mastery: isMastery(assessment),

        feedback: normalizeFeedback(
          assessment.feedback
        ),

        details: buildAssessmentDetails(
          assessment
        ),
      },
    });

  assessmentResultId = assessmentResult.id;



  /* ----------------------------------------------------------
   * 6. Update learner state
   * ----------------------------------------------------------
   *
   * learner-state.ts accepts one object.
   * ----------------------------------------------------------
   */

  const learnerState =
    await updateLearnerState({

      learnerId:
        session.learnerId,

      exerciseId:
        response.exerciseId,

      result:
        assessment,
    });


  /* ----------------------------------------------------------
   * 7. Determine progression
   * ----------------------------------------------------------
   */

  const progression =
  await determineProgression({
    learnerId:
      session.learnerId,

    exerciseId:
      response.exerciseId,

    result:
      assessment,
  });


  /* ----------------------------------------------------------
   * 8. Record progression
   *
   * The database assessmentResultId is passed separately.
   * ----------------------------------------------------------
   */

  await recordProgression(

    session.learnerId,

    response.exerciseId,

    progression,

    assessmentResultId
  );


  /* ----------------------------------------------------------
   * 9. Let runtime apply the result
   *
   * Runtime decides where the learner goes next.
   * ----------------------------------------------------------
   */

  await rememberLearnerSelection(
    session.id,
    runtimeSubmission.exercise as {
      selectionKey?: string;
    },
    response.value
  );

  const runtime =
    await processExerciseResult(

      session.id,

      assessment
    );


  return {

    sessionId:
      session.id,

    status:
      runtime.status,

    runtime,

    assessment,

    progression,
  };
}


export async function retrySavedAssessment(
  attemptId: string
) {
  const attempt = await prisma.exerciseAttempt.findUnique({
    where: { id: attemptId },
    include: {
      session: true,
      assessmentResult: true,
    },
  });

  if (!attempt) {
    throw new Error("Saved exercise attempt not found.");
  }

  // A completed assessment must not be processed again.
  if (attempt.assessmentResult) {
    throw new Error(
      "This attempt already has an assessment result."
    );
  }

  if (!attempt.answer || typeof attempt.answer !== "object") {
    throw new Error("The saved answer is missing or invalid.");
  }

  const savedAnswer = attempt.answer as {
    type?: unknown;
    value?: unknown;
    rawValue?: unknown;
    submittedAt?: unknown;
    attempt?: unknown;
  };

  if (
    savedAnswer.type !== "text" ||
    typeof savedAnswer.value !== "string"
  ) {
    throw new Error(
      "This recovery function supports saved text answers only."
    );
  }

  const session = attempt.session;

  if (session.status !== "IN_PROGRESS") {
    throw new Error(
      "The learning session is not active."
    );
  }

  const exercise = await getExerciseForSession(session.id);

  if (exercise.id !== attempt.exerciseId) {
    throw new Error(
      "The saved attempt does not match the current exercise."
    );
  }

  const response: LearnerResponse = {
    sessionId: session.id,
    exerciseId: attempt.exerciseId,
    type: "text",
    value: savedAnswer.value,
    attempt:
      typeof savedAnswer.attempt === "number"
        ? savedAnswer.attempt
        : 1,
    submittedAt:
      typeof savedAnswer.submittedAt === "string"
        ? savedAnswer.submittedAt
        : attempt.submittedAt.toISOString(),
  };

  // Retry the assessment only. Do not create another attempt.
 
  // Retry the assessment only. Do not create another attempt.
  let assessment: ExerciseResult;

  try {
    assessment = await assessOpenTextWithAI({
      exercise,
      response,
    });
  } catch (error) {
    // Keep the saved answer and allow the learner to retry later.
    console.error(
      "[PRÜFI] Assessment retry failed:",
      error
    );

    const unavailableAssessment: ExerciseResult = {
  exerciseId: attempt.exerciseId,
  responseType: "text",
  completed: false,
  correct: false,
  score: 0,
  feedback:
    "Die Sprachbewertung ist momentan nicht verfügbar. Deine Antwort bleibt gespeichert. Bitte versuche es später erneut.",
  evidence: [],
  nextAction: "retry",
  assessmentStatus: "unavailable",
  assessmentMethod: "ai",
};

    const runtime = await recoverFromAssessmentFailure(
      session.id
    );

    return {
      sessionId: session.id,
      status: runtime.status,
      runtime,
      assessment: unavailableAssessment,
      progression: null,
      recoveredAttemptId: attempt.id,
      attemptId: attempt.id,
    };
  }


  const assessedResult: ExerciseResult = {
    ...assessment,
    assessmentStatus: "assessed",
    assessmentMethod: "ai",
  };

  const assessmentResult = await prisma.assessmentResult.create({
    data: {
      learnerId: attempt.learnerId,
      attemptId: attempt.id,
      score: assessedResult.score ?? 0,
      passed: assessedResult.correct === true,
      mastery: isMastery(assessedResult),
      feedback: normalizeFeedback(assessedResult.feedback),
      details: buildAssessmentDetails(assessedResult),
    },
  });

  await updateLearnerState({
    learnerId: attempt.learnerId,
    exerciseId: attempt.exerciseId,
    result: assessedResult,
  });

  const progression = await determineProgression({
    learnerId: attempt.learnerId,
    exerciseId: attempt.exerciseId,
    result: assessedResult,
  });

  await recordProgression(
    attempt.learnerId,
    attempt.exerciseId,
    progression,
    assessmentResult.id
  );

  const runtime = await processExerciseResult(
    session.id,
    assessedResult
  );

  return {
    sessionId: session.id,
    status: runtime.status,
    runtime,
    assessment: assessedResult,
    progression,
    recoveredAttemptId: attempt.id,
  };
}



/* ============================================================
 * ADVANCE NON-RESPONSE CONTENT
 * ============================================================
 */

export async function advanceLearningSession(
  sessionId:
    string
) {

  return advanceRuntime(
    sessionId
  );
}


/* ============================================================
 * END-OF-DAY TRACK CHOICE
 * ============================================================
 *
 * Preserves:
 *
 *   PRÜFI → continue to next day
 *
 *   PRÜFI → FLIESI practice
 */

export async function selectEndOfDayPath(
  sessionId:
    string,

  choice:
    | "continue_prufi"
    | "practice_fliesi"
) {

  return chooseCompletionPath(
    sessionId,
    choice
  );
}


/* ============================================================
 * NORMALIZE RESPONSE ENGINE OUTPUT
 * ============================================================
 *
 * Response Engine may return additional information.
 *
 * Assessment Engine currently accepts only:
 *
 *   transcript
 *   extractedText
 *   normalizedText
 *
 * Keep this adapter here so the two engines remain decoupled.
 * ============================================================
 */

function normalizeProcessedResponse(
  processed:
    unknown
):
  {
    transcript?: string;
    extractedText?: string;
    normalizedText?: string;
  }
  | undefined {

  if (
    typeof processed !==
    "object" ||
    processed === null
  ) {

    return undefined;
  }


  const data =
    processed as Record<
      string,
      unknown
    >;


  return {

    transcript:
      typeof data.transcript ===
      "string"
        ? data.transcript
        : undefined,

    extractedText:
      typeof data.extractedText ===
      "string"
        ? data.extractedText
        : undefined,

    normalizedText:
      typeof data.normalizedText ===
      "string"
        ? data.normalizedText
        : undefined,
  };
}


/* ============================================================
 * MASTERY
 * ============================================================
 */

function isMastery(
  result:
    ExerciseResult
):
  boolean {

  return (
    result.correct === true &&
    typeof result.score ===
      "number" &&
    result.score >= 0.85
  );
}


/* ============================================================
 * ASSESSMENT DETAILS
 * ============================================================
 */

function buildAssessmentDetails(
  result:
    ExerciseResult
) {

  return {

    exerciseId:
      result.exerciseId,

    responseType:
      result.responseType,

    correct:
      result.correct ?? null,

    score:
      result.score ?? null,

    completed:
      result.completed,

    processed:
      result.processed ?? null,

    nextAction:
      result.nextAction,

    evidence:
      result.evidence.map(
        evidence => ({

          signal:
            evidence.signal,

          performance:
            evidence.performance,

          confidence:
            evidence.confidence,

          note:
            evidence.note ?? null,
        })
      ),
  };
}

function normalizeFeedback(
  feedback:
    | string
    | string[]
    | undefined
): string[] {

  if (
    Array.isArray(feedback)
  ) {
    return feedback;
  }

  if (
    typeof feedback === "string"
  ) {
    return [feedback];
  }

  return [];
}