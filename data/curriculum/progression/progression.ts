/**
 * PRÜFI — PROGRESSION ENGINE
 *
 * The progression layer of PRÜFI.
 *
 * RESPONSIBILITY
 *
 * The progression engine decides what should happen AFTER
 * learner performance has been assessed.
 *
 * It does NOT:
 *
 *   - create exercises
 *   - teach lesson content
 *   - evaluate individual answers
 *   - replace the session engine
 *   - replace the assessment engine
 *
 *
 * It answers:
 *
 *   "What should PRÜFI do next?"
 *
 *
 * ARCHITECTURE
 *
 *   Curriculum
 *        ↓
 *   Session Engine
 *        ↓
 *   Exercise
 *        ↓
 *   Learner Response
 *        ↓
 *   Assessment Engine
 *        ↓
 *   Assessment Result
 *        ↓
 *   Progression Engine
 *        ↓
 *   Next Action
 *
 *
 * PRÜFI is mastery-oriented.
 *
 * A learner should not automatically progress merely because
 * an exercise has been completed.
 *
 * Progress depends on:
 *
 *   - performance
 *   - mastery
 *   - repeated errors
 *   - remediation needs
 *   - recycling requirements
 *   - lesson completion
 *   - curriculum position
 */


/* ============================================================
 * IMPORTS
 * ============================================================
 */

import type {
  PrufiSession,
  PrufiSessionMode,
  PrufiLearnerState,
} from "./session-engine";

import type {
  PrufiAssessmentResult,
} from "./assessment-engine";

import type {
  PrufiAssessmentPolicy,
} from "./session-engine";


/* ============================================================
 * PROGRESSION DIMENSIONS
 * ============================================================
 *
 * These are intentionally broad.
 *
 * They allow the engine to track progression without tying
 * itself to one CEFR level or one exam.
 */

export type PrufiProgressionDimension =
  | "reading"
  | "listening"
  | "speaking"
  | "writing"
  | "grammar"
  | "vocabulary"
  | "pronunciation"
  | "comprehension"
  | "task-fulfilment"
  | "accuracy"
  | "fluency"
  | "naturalness"
  | "exam-performance";


/* ============================================================
 * PROGRESSION STAGE
 * ============================================================
 */

export type PrufiProgressionStage =
  | "not-started"
  | "encounter"
  | "practice"
  | "guided-production"
  | "independent-production"
  | "mastery"
  | "recycling"
  | "remediation";


/* ============================================================
 * PROGRESSION ACTION
 * ============================================================
 */

export type PrufiProgressionAction =
  | "continue"
  | "repeat"
  | "remediate"
  | "recycle"
  | "increase-difficulty"
  | "change-exercise"
  | "review"
  | "complete-lesson"
  | "complete-day"
  | "move-next-day"
  | "pause";


/* ============================================================
 * PROGRESSION TARGET
 * ============================================================
 */

export interface PrufiProgressionTarget {

  dimension:
    | PrufiProgressionDimension;

  stage:
    | PrufiProgressionStage;

  priority:
    | "critical"
    | "high"
    | "medium"
    | "low";

  reason: string;

  recommendedActions: string[];

  recyclingRequired: boolean;
}


/* ============================================================
 * PROGRESSION DECISION
 * ============================================================
 */

export interface PrufiProgressionDecision {

  action:
    | PrufiProgressionAction;

  reason: string;

  confidence: number;

  currentExerciseId?: string;

  nextExerciseId?: string;

  nextLessonId?: string;

  nextDayId?: string;

  targets: PrufiProgressionTarget[];

  learnerMessage: string;

  internalInstructions: string[];

}


/* ============================================================
 * LESSON PROGRESS
 * ============================================================
 */

export interface PrufiLessonProgress {

  lessonId: string;

  dayId: string;

  completedExerciseIds: string[];

  masteredExerciseIds: string[];

  failedExerciseIds: string[];

  remediatedExerciseIds: string[];

  recycledExerciseIds: string[];

  currentExerciseId?: string;

  completionPercentage: number;

  completed: boolean;

}


/* ============================================================
 * DAY PROGRESS
 * ============================================================
 */

export interface PrufiDayProgress {

  dayId: string;

  completedLessonIds: string[];

  completedExerciseIds: string[];

  masteredExerciseIds: string[];

  remediationRequired: boolean;

  recyclingRequired: boolean;

  completionPercentage: number;

  completed: boolean;

}


/* ============================================================
 * LEARNER PROGRESSION STATE
 * ============================================================
 */

export interface PrufiProgressionState {

  currentDayId: string;

  currentLessonId?: string;

  currentExerciseId?: string;

  completedDayIds: string[];

  completedLessonIds: string[];

  masteredExerciseIds: string[];

  exercisesNeedingRemediation: string[];

  exercisesNeedingRecycling: string[];

  weakDimensions: PrufiProgressionDimension[];

  strongDimensions: PrufiProgressionDimension[];

  lastDecision?: PrufiProgressionDecision;

}


/* ============================================================
 * DEFAULT PROGRESSION POLICY
 * ============================================================
 */

export interface PrufiProgressionPolicy {
  remediationScore: number;
  minimumPassScore: number;
  masteryScore: number;
  repeatedFailureThreshold: number;
  masteryConfirmationCount: number;
  maximumImmediateRepeats: number;
}

export const DEFAULT_PRUFI_PROGRESSION_POLICY: PrufiProgressionPolicy = {
  remediationScore: 0.50,
  minimumPassScore: 0.60,
  masteryScore: 0.80,
  repeatedFailureThreshold: 2,
  masteryConfirmationCount: 2,
  maximumImmediateRepeats: 2,
};

export const DEFAULT_PRUFI_ASSESSMENT_POLICY: PrufiAssessmentPolicy = {
  minimumPassScore: 0.60,

  masteryScore: 0.80,

  remediationScore: 0.50,

  maxRemediationAttempts: 3,

  feedbackPolicy: [
    "Prioritise the learning objective of the exercise.",
    "Do not correct errors unrelated to the current objective unless they interfere with understanding.",
    "Distinguish comprehension failure from language-production failure.",
    "Identify recurring errors rather than listing every minor error.",
    "Give concise, actionable feedback.",
    "After meaningful correction, provide an opportunity for reuse.",
    "Do not reveal answer keys before the learner has attempted the task.",
  ],

  scoringPolicy: [
    "Score according to the exercise assessment criteria.",
    "Do not award full credit when the target competence has not been demonstrated.",
    "Accept valid alternative answers when they satisfy the task.",
    "Do not penalise stylistic variation when the learner's answer is linguistically valid.",
  ],
};

/* ============================================================
 * SCORE HELPERS
 * ============================================================
 */

function clamp(
  value: number
): number {

  if (
    !Number.isFinite(value)
  ) {
    return 0;
  }

  return Math.max(
    0,
    Math.min(
      1,
      value
    )
  );
}


/* ============================================================
 * TARGET CREATION
 * ============================================================
 */

function createTarget(
  dimension: PrufiProgressionDimension,
  stage: PrufiProgressionStage,
  priority:
    | "critical"
    | "high"
    | "medium"
    | "low",
  reason: string,
  recommendedActions: string[],
  recyclingRequired = false
): PrufiProgressionTarget {

  return {

    dimension,

    stage,

    priority,

    reason,

    recommendedActions,

    recyclingRequired,

  };
}


/* ============================================================
 * DIMENSION MAPPING
 * ============================================================
 */

function mapExerciseToDimension(
  skill?: string
): PrufiProgressionDimension {

  switch (
    skill
  ) {

    case "reading":
      return "reading";

    case "listening":
      return "listening";

    case "speaking":
      return "speaking";

    case "writing":
      return "writing";

    case "grammar":
      return "grammar";

    case "vocabulary":
      return "vocabulary";

    default:
      return "accuracy";
  }
}


/* ============================================================
 * BUILD TARGETS FROM ASSESSMENT
 * ============================================================
 */

export function buildProgressionTargets(
  assessment: PrufiAssessmentResult
): PrufiProgressionTarget[] {

  const targets:
    PrufiProgressionTarget[] = [];


  /*
   * Remediation has highest priority.
   */

  if (
    assessment.needsRemediation
  ) {

    targets.push(
      createTarget(

        mapExerciseToDimension(
          assessment.skill
        ),

        "remediation",

        "critical",

        "The learner has not yet demonstrated sufficient performance.",

        [
          "repeat with support",
          "identify the underlying error",
          "provide targeted practice",
          "reassess before progressing",
        ],

        true
      )
    );
  }


  /*
   * Recycling.
   */

  if (
    assessment.needsRecycling
  ) {

    targets.push(
      createTarget(

        mapExerciseToDimension(
          assessment.skill
        ),

        "recycling",

        "high",

        "The learner needs another opportunity to retrieve or apply the language.",

        [
          "recycle the target",
          "change the context",
          "test retrieval again",
        ],

        true
      )
    );
  }


  /*
   * Mastery.
   */

  if (
    assessment.mastered
  ) {

    targets.push(
      createTarget(

        mapExerciseToDimension(
          assessment.skill
        ),

        "mastery",

        "medium",

        "The learner has demonstrated strong performance.",

        [
          "increase difficulty",
          "introduce a less predictable task",
          "move toward independent production",
        ],

        false
      )
    );
  }


  /*
   * Recommended focus from assessment.
   */

  assessment.recommendedFocus
    .forEach(
      (focus) => {

        const dimension =
          focus as
            PrufiProgressionDimension;


        targets.push(
          createTarget(

            dimension,

            "practice",

            "medium",

            `The assessment identified "${focus}" as a useful future focus.`,

            [
              "include targeted practice",
              "recycle in another context",
            ],

            true
          )
        );
      }
    );


  return targets;
}


/* ============================================================
 * DECIDE EXERCISE-LEVEL PROGRESSION
 * ============================================================
 */

export function decideExerciseProgression(
  assessment: PrufiAssessmentResult,
  policy: PrufiProgressionPolicy = DEFAULT_PRUFI_PROGRESSION_POLICY
):PrufiProgressionDecision {

  const score =
    clamp(
      assessment.score
    );


  /*
   * Severe failure.
   */

  if (
    score <
    policy.remediationScore
  ) {

    return {

      action:
        "remediate",

      reason:
        "Performance is below the remediation threshold.",

      confidence:
        0.95,

      currentExerciseId:
        assessment.exerciseId,

      targets:
        buildProgressionTargets(
          assessment
        ),

      learnerMessage:
        "Wir üben diesen Punkt noch einmal gezielt.",

      internalInstructions: [

        "Identify the underlying difficulty.",

        "Reduce task complexity if necessary.",

        "Provide a guided remediation exercise.",

        "Reassess before allowing normal progression.",

      ],
    };
  }


  /*
   * Failed but potentially recoverable.
   */

  if (
    score <
    policy.minimumPassScore
  ) {

    return {

      action:
        "repeat",

      reason:
        "The learner has not yet reached the minimum performance threshold.",

      confidence:
        0.90,

      currentExerciseId:
        assessment.exerciseId,

      targets:
        buildProgressionTargets(
          assessment
        ),

      learnerMessage:
        "Versuchen wir diese Aufgabe noch einmal.",

      internalInstructions: [

        "Do not simply repeat the exact same prompt.",

        "Change the surface context while preserving the objective.",

        "Give minimal additional support.",

        "Reassess the learner's second attempt.",

      ],
    };
  }


  /*
   * Successful but not yet mastered.
   */

  if (
    score <
    policy.masteryScore
  ) {

    return {

      action:
        assessment.needsRecycling
          ? "recycle"
          : "continue",

      reason:
        assessment.needsRecycling
          ? "The learner passed but still needs later recycling."
          : "The learner has demonstrated sufficient performance to continue.",

      confidence:
        0.82,

      currentExerciseId:
        assessment.exerciseId,

      targets:
        buildProgressionTargets(
          assessment
        ),

      learnerMessage:
        assessment.needsRecycling
          ? "Gut. Wir kommen später noch einmal auf diesen Punkt zurück."
          : "Gut gemacht. Wir gehen weiter.",

      internalInstructions: [

        "Continue with the lesson.",

        "Record any weak areas for later recycling.",

        "Do not over-remediate a successful response.",

      ],
    };
  }


  /*
   * Mastery.
   */

  return {

    action:
      "increase-difficulty",

    reason:
      "The learner has demonstrated mastery-level performance.",

    confidence:
      0.92,

    currentExerciseId:
      assessment.exerciseId,

    targets:
      buildProgressionTargets(
        assessment
      ),

    learnerMessage:
      "Sehr gut. Jetzt erhöhen wir die Herausforderung ein wenig.",

    internalInstructions: [

      "Increase task complexity.",

      "Reduce scaffolding.",

      "Increase independence.",

      "Introduce transfer to a new context.",

    ],
  };
}


/* ============================================================
 * LESSON COMPLETION
 * ============================================================
 */

export interface PrufiLessonCompletionInput {

  requiredExerciseIds: string[];

  completedExerciseIds: string[];

  masteredExerciseIds: string[];

  remediationExerciseIds?: string[];

  minimumMasteryRatio?: number;

}


/* ============================================================
 * LESSON COMPLETION CHECK
 * ============================================================
 */

export function evaluateLessonCompletion(
  input: PrufiLessonCompletionInput
): {
  completed: boolean;
  percentage: number;
  reason: string;
} {

  const required =
    input.requiredExerciseIds.length;


  if (
    required === 0
  ) {

    return {

      completed: false,

      percentage: 0,

      reason:
        "No required exercises are defined.",

    };
  }


  const completed =
    new Set(
      input.completedExerciseIds
    );


  const mastered =
    new Set(
      input.masteredExerciseIds
    );


  const completedCount =
    input.requiredExerciseIds
      .filter(
        (id) =>
          completed.has(id)
      )
      .length;


  const masteryCount =
    input.requiredExerciseIds
      .filter(
        (id) =>
          mastered.has(id)
      )
      .length;


  const completionPercentage =
    completedCount /
    required;


  const masteryRatio =
    masteryCount /
    required;


  const requiredMastery =
    input.minimumMasteryRatio ??
    0.70;


  const remediationOutstanding =
    (
      input.remediationExerciseIds ??
      []
    ).some(
      (id) =>
        !mastered.has(id)
    );


  if (
    remediationOutstanding
  ) {

    return {

      completed: false,

      percentage:
        completionPercentage,

      reason:
        "Required remediation has not yet been demonstrated.",

    };
  }


  if (
    completionPercentage < 1
  ) {

    return {

      completed: false,

      percentage:
        completionPercentage,

      reason:
        "Not all required exercises have been completed.",

    };
  }


  if (
    masteryRatio <
    requiredMastery
  ) {

    return {

      completed: false,

      percentage:
        masteryRatio,

      reason:
        "The learner has completed the lesson but has not demonstrated sufficient mastery.",

    };
  }


  return {

    completed: true,

    percentage: 1,

    reason:
      "The learner completed the required exercises and demonstrated sufficient mastery.",

  };
}


/* ============================================================
 * DAY COMPLETION
 * ============================================================
 */

export interface PrufiDayCompletionInput {

  requiredLessonIds: string[];

  completedLessonIds: string[];

  unresolvedRemediation?: string[];

  unresolvedCriticalTargets?: string[];

}


/* ============================================================
 * DAY COMPLETION CHECK
 * ============================================================
 */

export function evaluateDayCompletion(
  input: PrufiDayCompletionInput
): {
  completed: boolean;
  percentage: number;
  reason: string;
} {

  const required =
    input.requiredLessonIds.length;


  if (
    required === 0
  ) {

    return {

      completed: false,

      percentage: 0,

      reason:
        "No required lessons are defined.",

    };
  }


  const completed =
    new Set(
      input.completedLessonIds
    );


  const completedCount =
    input.requiredLessonIds
      .filter(
        (id) =>
          completed.has(id)
      )
      .length;


  const percentage =
    completedCount /
    required;


  if (
    input.unresolvedRemediation
      ?.length
  ) {

    return {

      completed: false,

      percentage,

      reason:
        "The day still contains unresolved remediation.",

    };
  }


  if (
    input.unresolvedCriticalTargets
      ?.length
  ) {

    return {

      completed: false,

      percentage,

      reason:
        "The day still contains unresolved critical learning targets.",

    };
  }


  if (
    percentage < 1
  ) {

    return {

      completed: false,

      percentage,

      reason:
        "Not all required lessons have been completed.",

    };
  }


  return {

    completed: true,

    percentage: 1,

    reason:
      "All required lessons have been completed.",

  };
}


/* ============================================================
 * NEXT DAY DECISION
 * ============================================================
 */

export interface PrufiNextDayInput {

  currentDayId: string;

  availableDayIds: string[];

  currentDayCompleted: boolean;

  unresolvedWeaknesses?: string[];

  allowAdvanceWithWeaknesses?: boolean;

}


/* ============================================================
 * DECIDE NEXT DAY
 * ============================================================
 */

export function decideNextDay(
  input: PrufiNextDayInput
): PrufiProgressionDecision {

  if (
    !input.currentDayCompleted
  ) {

    return {

      action:
        "complete-day",

      reason:
        "The current day has not yet satisfied its completion requirements.",

      confidence:
        0.99,

      currentExerciseId:
        undefined,

      targets: [],

      learnerMessage:
        "Wir schließen den heutigen Lernstoff noch ab.",

      internalInstructions: [

        "Keep the learner in the current day.",

        "Resolve required exercises before advancing.",

      ],
    };
  }


  const currentIndex =
    input.availableDayIds.indexOf(
      input.currentDayId
    );


  if (
    currentIndex === -1
  ) {

    return {

      action:
        "pause",

      reason:
        "The current day does not exist in the curriculum sequence.",

      confidence:
        1,

      targets: [],

      learnerMessage:
        "Die nächste Lerneinheit konnte nicht bestimmt werden.",

      internalInstructions: [

        "Validate the curriculum configuration.",

      ],
    };
  }


  const nextDay =
    input.availableDayIds[
      currentIndex + 1
    ];


  /*
   * Curriculum complete.
   */

  if (
    !nextDay
  ) {

    return {

      action:
        "complete-day",

      reason:
        "The current day is the final available curriculum day.",

      confidence:
        1,

      targets: [],

      learnerMessage:
        "Du hast den aktuellen Lernabschnitt abgeschlossen.",

      internalInstructions: [

        "Mark the curriculum sequence as complete.",

        "Do not attempt to generate a non-existent next day.",

      ],
    };
  }


  /*
   * Weaknesses normally do not block advancement.
   *
   * PRÜFI should remember them and recycle them later.
   */

  if (
    input.unresolvedWeaknesses?.length &&
    !input.allowAdvanceWithWeaknesses
  ) {

    return {

      action:
        "recycle",

      reason:
        "The learner can advance, but unresolved weaknesses should be recycled.",

      confidence:
        0.88,

      nextDayId:
        nextDay,

      targets:
        input.unresolvedWeaknesses.map(
          (weakness) =>
            createTarget(

              weakness as
                PrufiProgressionDimension,

              "recycling",

              "medium",

              `The learner has an unresolved weakness in "${weakness}".`,

              [
                "recycle in a future lesson",
                "monitor future performance",
              ],

              true
            )
        ),

      learnerMessage:
        "Du kannst weitermachen. Einige Punkte nehmen wir später noch einmal auf.",

      internalInstructions: [

        "Record unresolved weaknesses.",

        "Advance when appropriate.",

        "Do not unnecessarily block curriculum progression.",

      ],
    };
  }


  return {

    action:
      "move-next-day",

    reason:
      "The current day is complete and the learner may continue.",

    confidence:
      0.96,

    nextDayId:
      nextDay,

    targets: [],

    learnerMessage:
      "Sehr gut. Bereit für den nächsten Lerntag?",

    internalInstructions: [

      "Load the next curriculum day.",

      "Carry unresolved weaknesses into learner state.",

      "Preserve previously mastered material for recycling.",

    ],
  };
}


/* ============================================================
 * UPDATE PROGRESSION STATE
 * ============================================================
 */

export function updateProgressionState(
  state: PrufiProgressionState,
  assessment: PrufiAssessmentResult,
  decision: PrufiProgressionDecision
): PrufiProgressionState {

  const addUnique = (
    values: string[],
    value: string
  ): string[] => {

    return values.includes(value)
      ? values
      : [
          ...values,
          value,
        ];
  };


  const remove = (
    values: string[],
    value: string
  ): string[] => {

    return values.filter(
      (item) =>
        item !== value
    );
  };


  let next =
    {
      ...state,
      lastDecision:
        decision,
    };


  /*
   * Successful mastery.
   */

  if (
    assessment.mastered
  ) {

    next = {

      ...next,

      masteredExerciseIds:
        addUnique(
          next.masteredExerciseIds,
          assessment.exerciseId
        ),

      exercisesNeedingRemediation:
        remove(
          next.exercisesNeedingRemediation,
          assessment.exerciseId
        ),

      exercisesNeedingRecycling:
        assessment.needsRecycling
          ? addUnique(
              next.exercisesNeedingRecycling,
              assessment.exerciseId
            )
          : remove(
              next.exercisesNeedingRecycling,
              assessment.exerciseId
            ),
    };
  }


  /*
   * Remediation.
   */

  if (
    assessment.needsRemediation
  ) {

    next = {

      ...next,

      exercisesNeedingRemediation:
        addUnique(
          next.exercisesNeedingRemediation,
          assessment.exerciseId
        ),

    };
  }


  /*
   * Recycling.
   */

  if (
    assessment.needsRecycling
  ) {

    next = {

      ...next,

      exercisesNeedingRecycling:
        addUnique(
          next.exercisesNeedingRecycling,
          assessment.exerciseId
        ),

    };
  }


  return next;
}


/* ============================================================
 * BUILD PROGRESSION SUMMARY
 * ============================================================
 */

export interface PrufiProgressionSummary {

  currentDayId: string;

  currentLessonId?: string;

  completedDays: number;

  completedLessons: number;

  masteredExercises: number;

  remediationItems: number;

  recyclingItems: number;

  weakDimensions: PrufiProgressionDimension[];

  strongDimensions: PrufiProgressionDimension[];

}


/* ============================================================
 * SUMMARY
 * ============================================================
 */

export function buildProgressionSummary(
  state: PrufiProgressionState
): PrufiProgressionSummary {

  return {

    currentDayId:
      state.currentDayId,

    currentLessonId:
      state.currentLessonId,

    completedDays:
      state.completedDayIds.length,

    completedLessons:
      state.completedLessonIds.length,

    masteredExercises:
      state.masteredExerciseIds.length,

    remediationItems:
      state.exercisesNeedingRemediation
        .length,

    recyclingItems:
      state.exercisesNeedingRecycling
        .length,

    weakDimensions:
      state.weakDimensions,

    strongDimensions:
      state.strongDimensions,

  };
}


/* ============================================================
 * VALIDATION
 * ============================================================
 */

export function validateProgressionDecision(
  decision: PrufiProgressionDecision
): string[] {

  const errors: string[] = [];


  if (
    !decision.action
  ) {

    errors.push(
      "Progression decision has no action."
    );
  }


  if (
    !decision.reason
  ) {

    errors.push(
      "Progression decision has no reason."
    );
  }


  if (
    decision.confidence < 0 ||
    decision.confidence > 1
  ) {

    errors.push(
      "Progression confidence must be between 0 and 1."
    );
  }


  if (
    !Array.isArray(
      decision.targets
    )
  ) {

    errors.push(
      "Progression targets must be an array."
    );
  }


  if (
    !Array.isArray(
      decision.internalInstructions
    )
  ) {

    errors.push(
      "Progression instructions must be an array."
    );
  }


  return errors;
}


/* ============================================================
 * DEFAULT EXPORT
 * ============================================================
 */

export const PRUFI_PROGRESSION_ENGINE = {

  buildProgressionTargets,

  decideExerciseProgression,

  evaluateLessonCompletion,

  evaluateDayCompletion,

  decideNextDay,

  updateProgressionState,

  buildProgressionSummary,

  validateProgressionDecision,

  config:
    DEFAULT_PRUFI_PROGRESSION_POLICY,

};