/**
 * PRÜFI — Assessment Engine
 *
 * The assessment layer of PRÜFI.
 *
 * RESPONSIBILITY
 *
 * The assessment engine evaluates learner performance.
 *
 * It does NOT:
 *
 *   - select curriculum content
 *   - create sessions
 *   - decide the day's topic
 *   - generate lesson content
 *   - replace the session engine
 *
 * It answers:
 *
 *   What did the learner demonstrate?
 *   How well did they perform?
 *   What errors occurred?
 *   What needs remediation?
 *   What should be recycled?
 *   Is the learner ready to continue?
 *
 *
 * ARCHITECTURE
 *
 *   Exercise
 *       ↓
 *   Learner Response
 *       ↓
 *   Assessment Engine
 *       ↓
 *   Assessment Result
 *       ↓
 *   Session Engine
 *       ↓
 *   Progression / Remediation
 *
 *
 * IMPORTANT
 *
 * The AI may provide the raw analysis of a response,
 * but this engine normalises that analysis into a stable
 * PRÜFI assessment contract.
 */


/* ============================================================
 * IMPORTS
 * ============================================================
 */

import type {
  PrufiExercise,
  PrufiExerciseType,
  PrufiSkill,
  PrufiResponseAnalysis,
  PrufiAssessmentPolicy,
} from "./session-engine";


/* ============================================================
 * RESPONSE INPUT
 * ============================================================
 */

export interface PrufiLearnerResponse {

  exerciseId: string;

  /**
   * The actual learner response.
   *
   * Text exercises:
   *   string
   *
   * Choice exercises:
   *   string[]
   *
   * Voice exercises:
   *   transcription / transcript
   *
   * Audio exercises:
   *   learner's answer
   */
  value:
    | string
    | string[]
    | null;

  /**
   * Optional original audio reference.
   *
   * Useful later when WhatsApp voice notes are integrated.
   */
  audioUrl?: string;

  /**
   * Optional transcript generated from audio.
   */
  transcript?: string;

  /**
   * Time spent on the exercise.
   */
  responseTimeSeconds?: number;

  /**
   * Number of hints used.
   */
  hintsUsed?: number;

  /**
   * Whether the learner requested a translation.
   */
  translationRequested?: boolean;

  /**
   * Optional metadata supplied by the interface.
   */
  metadata?: Record<string, unknown>;
}


/* ============================================================
 * ERROR CATEGORIES
 * ============================================================
 */

export type PrufiErrorCategory =
  | "grammar"
  | "vocabulary"
  | "comprehension"
  | "spelling"
  | "pronunciation"
  | "word-order"
  | "verb-position"
  | "preposition"
  | "article"
  | "case"
  | "tense"
  | "modal-verb"
  | "separable-verb"
  | "register"
  | "task-fulfilment"
  | "coherence"
  | "cohesion"
  | "naturalness"
  | "other";


/* ============================================================
 * ERROR
 * ============================================================
 */

export interface PrufiAssessmentError {

  id: string;

  category: PrufiErrorCategory;

  description: string;

  /**
   * Optional learner wording.
   */
  learnerText?: string;

  /**
   * Optional improved wording.
   */
  correction?: string;

  /**
   * Severity.
   */
  severity:
    | "minor"
    | "moderate"
    | "major";

  /**
   * Whether the error interfered with communication.
   */
  affectsMeaning: boolean;

  /**
   * Whether this error should be recycled later.
   */
  needsRecycling: boolean;

  /**
   * Optional tags for learner state.
   */
  tags?: string[];
}


/* ============================================================
 * ASSESSMENT DIMENSION
 * ============================================================
 */

export interface PrufiAssessmentDimension {

  id: string;

  name: string;

  score: number;

  weight: number;

  evidence?: string[];

  errors?: PrufiAssessmentError[];
}


/* ============================================================
 * ASSESSMENT RESULT
 * ============================================================
 */

export interface PrufiAssessmentResult {

  exerciseId: string;

  exerciseType: PrufiExerciseType;

  skill: PrufiSkill;

  /**
   * Overall score from 0 to 1.
   */
  score: number;

  /**
   * Whether the minimum pass threshold was achieved.
   */
  passed: boolean;

  /**
   * Whether mastery threshold was achieved.
   */
  mastered: boolean;

  /**
   * Whether targeted remediation is recommended.
   */
  needsRemediation: boolean;

  /**
   * Whether the language should be recycled later.
   */
  needsRecycling: boolean;

  /**
   * Structured dimensions.
   */
  dimensions: PrufiAssessmentDimension[];

  /**
   * Structured errors.
   */
  errors: PrufiAssessmentError[];

  /**
   * Positive observations.
   */
  strengths: string[];

  /**
   * Short learner-facing feedback.
   */
  feedback: string[];

  /**
   * Internal recommendation.
   */
  recommendedAction:
    | "continue"
    | "repeat"
    | "remediate"
    | "recycle"
    | "increase-difficulty";

  /**
   * Suggested future focus.
   */
  recommendedFocus: string[];

  /**
   * Raw analysis supplied by the AI.
   */
  rawAnalysis?: PrufiResponseAnalysis;
}


/* ============================================================
 * DEFAULT DIMENSIONS
 * ============================================================
 */

const DEFAULT_DIMENSIONS: Record<
  PrufiExerciseType,
  string[]
> = {

  reading: [
    "comprehension",
    "task-fulfilment",
  ],

  listening: [
    "comprehension",
    "task-fulfilment",
  ],

  writing: [
    "task-fulfilment",
    "grammar",
    "vocabulary",
    "coherence",
    "cohesion",
  ],

  speaking: [
    "task-fulfilment",
    "grammar",
    "vocabulary",
    "coherence",
    "naturalness",
  ],

  grammar: [
    "grammar",
    "accuracy",
  ],

  vocabulary: [
    "vocabulary",
    "accuracy",
  ],

  "language-blocks": [
    "grammar",
    "vocabulary",
    "accuracy",
  ],

  mixed: [
    "task-fulfilment",
    "accuracy",
    "comprehension",
  ],
};


/* ============================================================
 * DIMENSION WEIGHTS
 * ============================================================
 */

const DEFAULT_WEIGHTS: Record<
  string,
  number
> = {

  comprehension: 1,

  "task-fulfilment": 1.2,

  grammar: 1,

  vocabulary: 1,

  accuracy: 1,

  coherence: 1,

  cohesion: 1,

  naturalness: 0.8,

};


/* ============================================================
 * SCORE NORMALISATION
 * ============================================================
 */

export function normalizeScore(
  score: number
): number {

  if (
    Number.isNaN(score) ||
    !Number.isFinite(score)
  ) {
    return 0;
  }

  return Math.min(
    1,
    Math.max(
      0,
      score
    )
  );
}


/* ============================================================
 * ERROR ID
 * ============================================================
 */

function createErrorId(
  exerciseId: string,
  index: number
): string {

  return [
    exerciseId,
    "error",
    index + 1,
  ].join("-");
}


/* ============================================================
 * ERROR NORMALISATION
 * ============================================================
 */

export function normalizeErrors(
  exerciseId: string,
  analysis: PrufiResponseAnalysis
): PrufiAssessmentError[] {

  const errors: PrufiAssessmentError[] = [];


  const addErrors = (
    category: PrufiErrorCategory,
    values: string[] | undefined,
    severity:
      | "minor"
      | "moderate"
      | "major" = "minor"
  ) => {

    if (!values?.length) {
      return;
    }

    values.forEach(
      (description) => {

        errors.push({

          id:
            createErrorId(
              exerciseId,
              errors.length
            ),

          category,

          description,

          severity,

          affectsMeaning:
            severity === "major",

          needsRecycling:
            severity !== "minor",

          tags: [
            category,
          ],

        });
      }
    );
  };


  addErrors(
    "grammar",
    analysis.grammarErrors
  );

  addErrors(
    "vocabulary",
    analysis.vocabularyErrors
  );

  addErrors(
    "comprehension",
    analysis.comprehensionErrors,
    "major"
  );

  addErrors(
    "spelling",
    analysis.spellingErrors
  );

  addErrors(
    "pronunciation",
    analysis.pronunciationErrors
  );

  addErrors(
    "word-order",
    analysis.structuralErrors
  );


  return errors;
}


/* ============================================================
 * DIMENSION SCORE
 * ============================================================
 */

function getDimensionScore(
  dimension: string,
  overallScore: number,
  analysis: PrufiResponseAnalysis
): number {

  const errors = [
    ...(analysis.grammarErrors ?? []),
    ...(analysis.vocabularyErrors ?? []),
    ...(analysis.comprehensionErrors ?? []),
    ...(analysis.spellingErrors ?? []),
    ...(analysis.pronunciationErrors ?? []),
    ...(analysis.structuralErrors ?? []),
  ];


  if (
    dimension === "grammar"
  ) {

    return errors.length > 0 &&
      analysis.grammarErrors?.length
      ? Math.max(
          0,
          overallScore -
            analysis.grammarErrors.length *
              0.08
        )
      : overallScore;
  }


  if (
    dimension === "vocabulary"
  ) {

    return errors.length > 0 &&
      analysis.vocabularyErrors?.length
      ? Math.max(
          0,
          overallScore -
            analysis.vocabularyErrors.length *
              0.08
        )
      : overallScore;
  }


  if (
    dimension === "comprehension"
  ) {

    if (
      analysis.comprehensionErrors?.length
    ) {

      return Math.max(
        0,
        overallScore -
          analysis.comprehensionErrors.length *
            0.12
      );
    }

    return overallScore;
  }


  return overallScore;
}


/* ============================================================
 * BUILD DIMENSIONS
 * ============================================================
 */

export function buildAssessmentDimensions(
  exercise: PrufiExercise,
  analysis: PrufiResponseAnalysis
): PrufiAssessmentDimension[] {

  const dimensionNames =
    DEFAULT_DIMENSIONS[
      exercise.type
    ] ?? [
      "accuracy",
    ];


  return dimensionNames.map(
    (name) => {

      const score =
        normalizeScore(
          getDimensionScore(
            name,
            analysis.score,
            analysis
          )
        );


      return {

        id:
          `${exercise.id}-${name}`,

        name,

        score,

        weight:
          DEFAULT_WEIGHTS[name] ??
          1,

        evidence:
          [],

        errors:
          [],

      };
    }
  );
}


/* ============================================================
 * WEIGHTED SCORE
 * ============================================================
 */

export function calculateWeightedScore(
  dimensions: PrufiAssessmentDimension[]
): number {

  if (
    dimensions.length === 0
  ) {
    return 0;
  }


  const totalWeight =
    dimensions.reduce(
      (sum, dimension) =>
        sum + dimension.weight,
      0
    );


  if (
    totalWeight === 0
  ) {
    return 0;
  }


  const weighted =
    dimensions.reduce(
      (sum, dimension) =>
        sum +
        dimension.score *
          dimension.weight,
      0
    );


  return normalizeScore(
    weighted /
      totalWeight
  );
}


/* ============================================================
 * RECOMMENDED ACTION
 * ============================================================
 */

export function determineAssessmentAction(
  score: number,
  analysis: PrufiResponseAnalysis,
  policy: PrufiAssessmentPolicy
): PrufiAssessmentResult[
  "recommendedAction"
] {

  const normalized =
    normalizeScore(score);


  if (
    normalized <
    policy.remediationScore
  ) {

    return "remediate";
  }


  if (
    normalized <
    policy.minimumPassScore
  ) {

    return "repeat";
  }


  if (
    analysis.recyclingNeeded
  ) {

    return "recycle";
  }


  if (
    normalized >=
    policy.masteryScore
  ) {

    return "increase-difficulty";
  }


  return "continue";
}


/* ============================================================
 * FEEDBACK GENERATION
 * ============================================================
 */

export function buildLearnerFeedback(
  exercise: PrufiExercise,
  analysis: PrufiResponseAnalysis,
  score: number
): string[] {

  const feedback: string[] = [];


  /*
   * Strength first.
   */

  if (
    analysis.strengths?.length
  ) {

    feedback.push(
      ...analysis.strengths.slice(
        0,
        2
      )
    );
  }


  /*
   * Task performance.
   */

  if (
    analysis.competenceDemonstrated
  ) {

    feedback.push(
      "Du hast das Lernziel dieser Aufgabe erfolgreich gezeigt."
    );

  } else if (
    analysis.taskUnderstanding === false
  ) {

    feedback.push(
      "Achte zunächst genau auf die Aufgabenstellung."
    );
  }


  /*
   * Focused correction.
   */

  const errors = [
    ...(analysis.grammarErrors ?? []),
    ...(analysis.vocabularyErrors ?? []),
    ...(analysis.comprehensionErrors ?? []),
    ...(analysis.spellingErrors ?? []),
    ...(analysis.pronunciationErrors ?? []),
    ...(analysis.structuralErrors ?? []),
  ];


  if (
    errors.length > 0
  ) {

    feedback.push(
      `Wichtiger Verbesserungsbereich: ${errors[0]}`
    );
  }


  /*
   * Exercise-specific fallback.
   */

  if (
    feedback.length === 0
  ) {

    if (
      score >= 0.80
    ) {

      feedback.push(
        "Sehr gute Leistung. Versuche jetzt, die Sprache noch selbstständiger anzuwenden."
      );

    } else if (
      score >= 0.60
    ) {

      feedback.push(
        "Gute Grundlage. Wiederhole die wichtigsten Punkte und versuche es noch einmal selbstständig."
      );

    } else {

      feedback.push(
        `Wir üben "${exercise.objective}" noch einmal gezielt.`
      );
    }
  }


  return feedback.slice(
    0,
    4
  );
}


/* ============================================================
 * MAIN ASSESSMENT FUNCTION
 * ============================================================
 */

export function assessResponse(
  exercise: PrufiExercise,
  analysis: PrufiResponseAnalysis,
  policy: PrufiAssessmentPolicy
): PrufiAssessmentResult {

  const normalizedScore =
    normalizeScore(
      analysis.score
    );


  const dimensions =
    buildAssessmentDimensions(
      exercise,
      analysis
    );


  /*
   * The weighted score is deliberately calculated from
   * dimensions rather than simply trusting one raw number.
   */

  const score =
    dimensions.length > 0
      ? calculateWeightedScore(
          dimensions
        )
      : normalizedScore;


  const errors =
    normalizeErrors(
      exercise.id,
      analysis
    );


  const needsRemediation =
    score <
    policy.remediationScore ||
    Boolean(
      analysis.remediationNeeded
    );


  const needsRecycling =
    Boolean(
      analysis.recyclingNeeded
    ) ||
    errors.some(
      (error) =>
        error.needsRecycling
    );


  const recommendedAction =
    determineAssessmentAction(
      score,
      analysis,
      policy
    );


  const passed =
    score >=
    policy.minimumPassScore;


  const mastered =
    score >=
    policy.masteryScore &&
    !needsRemediation;


  const recommendedFocus =
    [
      ...(analysis.recommendedFocus ?? []),
      ...errors
        .filter(
          (error) =>
            error.needsRecycling
        )
        .map(
          (error) =>
            error.category
        ),
    ];


  return {

    exerciseId:
      exercise.id,

    exerciseType:
      exercise.type,

    skill:
      exercise.skill,

    score,

    passed,

    mastered,

    needsRemediation,

    needsRecycling,

    dimensions,

    errors,

    strengths:
      analysis.strengths ?? [],

    feedback:
      buildLearnerFeedback(
        exercise,
        analysis,
        score
      ),

    recommendedAction,

    recommendedFocus:
      [
        ...new Set(
          recommendedFocus
        ),
      ],

    rawAnalysis:
      analysis,

  };
}


/* ============================================================
 * DIRECT OBJECTIVE ASSESSMENT
 *
 * Useful for deterministic exercises such as:
 *
 *   multiple choice
 *   vocabulary
 *   grammar
 *   matching
 *
 * AI evaluation is not always necessary.
 * ============================================================
 */

export interface DeterministicAssessmentInput {

  learnerAnswer:
    | string
    | string[]
    | null;

  correctAnswer:
    | string
    | string[];

  acceptedAnswers?: (
    | string
    | string[]
  )[];

  caseSensitive?: boolean;

  allowPartial?: boolean;
}


function normaliseText(
  value: string,
  caseSensitive = false
): string {

  const cleaned =
    value
      .trim()
      .replace(
        /\s+/g,
        " "
      );

  return caseSensitive
    ? cleaned
    : cleaned.toLowerCase();
}


function answersEqual(
  a:
    | string
    | string[],
  b:
    | string
    | string[],
  caseSensitive = false
): boolean {

  if (
    Array.isArray(a) &&
    Array.isArray(b)
  ) {

    if (
      a.length !== b.length
    ) {
      return false;
    }


    return a.every(
      (value, index) =>
        normaliseText(
          value,
          caseSensitive
        ) ===
        normaliseText(
          b[index],
          caseSensitive
        )
    );
  }


  if (
    typeof a === "string" &&
    typeof b === "string"
  ) {

    return (
      normaliseText(
        a,
        caseSensitive
      ) ===
      normaliseText(
        b,
        caseSensitive
      )
    );
  }


  return false;
}


export function assessDeterministic(
  exercise: PrufiExercise,
  input: DeterministicAssessmentInput,
  policy: PrufiAssessmentPolicy
): PrufiAssessmentResult {

  const {
    learnerAnswer,
    correctAnswer,
    acceptedAnswers = [],
    caseSensitive = false,
  } = input;


  let correct =
    answersEqual(
      learnerAnswer as string | string[],
      correctAnswer,
      caseSensitive
    );


  if (
    !correct
  ) {

    correct =
      acceptedAnswers.some(
        (answer) =>
          answersEqual(
            learnerAnswer as string | string[],
            answer,
            caseSensitive
          )
      );
  }


  const analysis:
    PrufiResponseAnalysis = {

    correct,

    score:
      correct
        ? 1
        : 0,

    taskUnderstanding:
      correct,

    competenceDemonstrated:
      correct,

    strengths:
      correct
        ? [
            "Die Antwort ist korrekt."
          ]
        : [],

    remediationNeeded:
      !correct,

    recyclingNeeded:
      !correct,

    feedback:
      correct
        ? [
            "Richtig."
          ]
        : [
            "Noch einmal versuchen."
          ],
  };


  return assessResponse(
    exercise,
    analysis,
    policy
  );
}


/* ============================================================
 * PARTIAL SCORE
 *
 * Useful for:
 *
 *   matching
 *   multiple answers
 *   vocabulary sets
 *   ordering
 * ============================================================
 */

export function calculatePartialScore(
  correctItems: number,
  totalItems: number
): number {

  if (
    totalItems <= 0
  ) {
    return 0;
  }


  return normalizeScore(
    correctItems /
      totalItems
  );
}


/* ============================================================
 * PRODUCTION ASSESSMENT
 *
 * Used after AI analysis of:
 *
 *   writing
 *   speaking
 *
 * The AI supplies the linguistic analysis.
 * This function converts it into PRÜFI's stable result.
 * ============================================================
 */

export function assessProduction(
  exercise: PrufiExercise,
  analysis: PrufiResponseAnalysis,
  policy: PrufiAssessmentPolicy
): PrufiAssessmentResult {

  if (
    exercise.type !== "writing" &&
    exercise.type !== "speaking"
  ) {

    throw new Error(
      `PRÜFI: assessProduction() requires a writing or speaking exercise. Received "${exercise.type}".`
    );
  }


  return assessResponse(
    exercise,
    analysis,
    policy
  );
}


/* ============================================================
 * AUDIO / SPEAKING ASSESSMENT
 * ============================================================
 */

export interface PrufiAudioAnalysis {

  transcript?: string;

  pronunciationScore?: number;

  fluencyScore?: number;

  grammarScore?: number;

  vocabularyScore?: number;

  taskFulfilmentScore?: number;

  hesitationScore?: number;

  pronunciationIssues?: string[];

  grammarIssues?: string[];

  vocabularyIssues?: string[];

  strengths?: string[];

  recommendedFocus?: string[];
}


export function assessAudioResponse(
  exercise: PrufiExercise,
  audioAnalysis: PrufiAudioAnalysis,
  policy: PrufiAssessmentPolicy
): PrufiAssessmentResult {

  if (
    exercise.type !== "speaking"
  ) {

    throw new Error(
      "PRÜFI: Audio assessment requires a speaking exercise."
    );
  }


  const scores = [

    audioAnalysis.pronunciationScore,

    audioAnalysis.fluencyScore,

    audioAnalysis.grammarScore,

    audioAnalysis.vocabularyScore,

    audioAnalysis.taskFulfilmentScore,

  ].filter(
    (
      value
    ): value is number =>
      value !== undefined
  );


  const score =
    scores.length > 0
      ? scores.reduce(
          (sum, value) =>
            sum + normalizeScore(value),
          0
        ) /
        scores.length
      : 0;


  const analysis:
    PrufiResponseAnalysis = {

    correct:
      score >=
      policy.minimumPassScore,

    score,

    competenceDemonstrated:
      score >=
      policy.minimumPassScore,

    grammarErrors:
      audioAnalysis.grammarIssues,

    vocabularyErrors:
      audioAnalysis.vocabularyIssues,

    pronunciationErrors:
      audioAnalysis.pronunciationIssues,

    strengths:
      audioAnalysis.strengths,

    remediationNeeded:
      score <
      policy.remediationScore,

    recyclingNeeded:
      Boolean(
        audioAnalysis.recommendedFocus
          ?.length
      ),

    recommendedFocus:
      audioAnalysis.recommendedFocus,

    feedback: [],

  };


  return assessResponse(
    exercise,
    analysis,
    policy
  );
}


/* ============================================================
 * WRITING ASSESSMENT
 * ============================================================
 */

export interface PrufiWritingAnalysis {

  taskFulfilmentScore?: number;

  grammarScore?: number;

  vocabularyScore?: number;

  coherenceScore?: number;

  cohesionScore?: number;

  spellingScore?: number;

  grammarErrors?: string[];

  vocabularyErrors?: string[];

  spellingErrors?: string[];

  coherenceIssues?: string[];

  cohesionIssues?: string[];

  strengths?: string[];

  recommendedFocus?: string[];
}


export function assessWritingResponse(
  exercise: PrufiExercise,
  writingAnalysis: PrufiWritingAnalysis,
  policy: PrufiAssessmentPolicy
): PrufiAssessmentResult {

  if (
    exercise.type !== "writing"
  ) {

    throw new Error(
      "PRÜFI: Writing assessment requires a writing exercise."
    );
  }


  const scores = [

    writingAnalysis.taskFulfilmentScore,

    writingAnalysis.grammarScore,

    writingAnalysis.vocabularyScore,

    writingAnalysis.coherenceScore,

    writingAnalysis.cohesionScore,

    writingAnalysis.spellingScore,

  ].filter(
    (
      value
    ): value is number =>
      value !== undefined
  );


  const score =
    scores.length > 0
      ? scores.reduce(
          (sum, value) =>
            sum + normalizeScore(value),
          0
        ) /
        scores.length
      : 0;


  const structuralErrors = [

    ...(writingAnalysis.coherenceIssues ?? []),

    ...(writingAnalysis.cohesionIssues ?? []),

  ];


  const analysis:
    PrufiResponseAnalysis = {

    correct:
      score >=
      policy.minimumPassScore,

    score,

    taskUnderstanding:
      Boolean(
        writingAnalysis
          .taskFulfilmentScore !==
        undefined
      ),

    competenceDemonstrated:
      score >=
      policy.minimumPassScore,

    grammarErrors:
      writingAnalysis.grammarErrors,

    vocabularyErrors:
      writingAnalysis.vocabularyErrors,

    spellingErrors:
      writingAnalysis.spellingErrors,

    structuralErrors,

    strengths:
      writingAnalysis.strengths,

    remediationNeeded:
      score <
      policy.remediationScore,

    recyclingNeeded:
      Boolean(
        writingAnalysis
          .recommendedFocus
          ?.length
      ),

    recommendedFocus:
      writingAnalysis
        .recommendedFocus,

    feedback: [],

  };


  return assessResponse(
    exercise,
    analysis,
    policy
  );
}


/* ============================================================
 * ASSESSMENT VALIDATION
 * ============================================================
 */

export function validateAssessment(
  result: PrufiAssessmentResult
): string[] {

  const errors: string[] = [];


  if (
    !result.exerciseId
  ) {

    errors.push(
      "Assessment has no exercise ID."
    );
  }


  if (
    !result.skill
  ) {

    errors.push(
      "Assessment has no skill."
    );
  }


  if (
    result.score < 0 ||
    result.score > 1
  ) {

    errors.push(
      "Assessment score must be between 0 and 1."
    );
  }


  if (
    result.dimensions.length === 0
  ) {

    errors.push(
      "Assessment contains no dimensions."
    );
  }


  if (
    !Array.isArray(
      result.feedback
    )
  ) {

    errors.push(
      "Assessment feedback must be an array."
    );
  }


  return errors;
}


/* ============================================================
 * DEFAULT EXPORT
 * ============================================================
 */

export const PRUFI_ASSESSMENT_ENGINE = {

  assessResponse,

  assessDeterministic,

  assessProduction,

  assessAudioResponse,

  assessWritingResponse,

  calculatePartialScore,

  calculateWeightedScore,

  determineAssessmentAction,

  buildAssessmentDimensions,

  buildLearnerFeedback,

  normalizeErrors,

  normalizeScore,

  validateAssessment,

  config: {

    dimensions:
      DEFAULT_DIMENSIONS,

    weights:
      DEFAULT_WEIGHTS,

  },

};