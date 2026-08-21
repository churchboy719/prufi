/**
 * PRÜFI — PROGRESSION ENGINE
 *
 * RESPONSIBILITY
 *
 * The progression engine decides what should happen AFTER
 * learner performance has been assessed.
 *
 * It does NOT:
 *
 *   - evaluate raw learner responses
 *   - transcribe audio
 *   - analyse pronunciation
 *   - read images
 *   - generate exercises
 *   - control runtime position
 *   - teach lesson content
 *
 *
 * FLOW
 *
 *   Exercise
 *      ↓
 *   Learner Response
 *      ↓
 *   Response Processing
 *      ↓
 *   Assessment
 *      ↓
 *   ExerciseResult
 *      ↓
 *   Learner State
 *      ↓
 *   Progression Engine
 *      ↓
 *   Runtime
 *
 *
 * DATABASE PROGRESSION ACTIONS
 *
 *   REMEDIATE
 *   REPEAT
 *   PROGRESS
 *   COMPLETE
 *
 *
 * IMPORTANT
 *
 * ExerciseResult.nextAction and Prisma ProgressionAction
 * are intentionally different concepts.
 *
 * ExerciseResult.nextAction:
 *
 *   continue
 *   retry
 *   remediate
 *   increase_challenge
 *   decrease_challenge
 *   complete_block
 *
 * Prisma ProgressionAction:
 *
 *   REMEDIATE
 *   REPEAT
 *   PROGRESS
 *   COMPLETE
 *
 *
 * The progression engine translates the first into the second.
 *
 *
 * PRÜFI / FLIESI
 *
 * PRÜFI and FLIESI are learning tracks.
 *
 * They are NOT LearningMode values.
 *
 * LearningMode remains:
 *
 *   LEARN
 *   PERFORM
 *
 * The end-of-day track choice is therefore returned as a
 * progression decision for the runtime to handle.
 */


/* ============================================================
 * IMPORTS
 * ============================================================
 */

import { prisma } from "../db/prisma";

import {
  getLearnerState,
} from "./learner-state";

import type {
  DiagnosticSignal,
  ExerciseResult,
  PerformanceLevel,
} from "./exercise-types";


/* ============================================================
 * TYPES
 * ============================================================
 */

/**
 * These values must match the Prisma ProgressionAction enum.
 */
export type ProgressionAction =
  | "REMEDIATE"
  | "REPEAT"
  | "PROGRESS"
  | "COMPLETE";


/**
 * JSON-safe value.
 *
 * Used because Prisma Json fields must contain JSON-compatible
 * values and not arbitrary unknown values.
 */
type JsonPrimitive =
  | string
  | number
  | boolean
  | null;


export type JsonValue =
  | JsonPrimitive
  | JsonValue[]
  | {
      [key: string]: JsonValue;
    };


/**
 * Result produced by the progression engine.
 */
export type ProgressionDecision = {

  /**
   * Database progression action.
   */
  action:
    ProgressionAction;

  /**
   * Human-readable explanation of the decision.
   */
  reason:
    string;

  /**
   * Learner-state signals involved in the decision.
   */
  signals:
    DiagnosticSignal[];

  /**
   * Confidence in the progression decision.
   *
   * This is NOT a CEFR score.
   */
  confidence:
    number;

  /**
   * Snapshot before progression.
   */
  previousState:
    JsonValue;

  /**
   * Snapshot after progression.
   */
  nextState:
    JsonValue;

  /**
   * Whether the current exercise itself is complete.
   */
  completed:
    boolean;

  /**
   * Whether runtime should present the end-of-day
   * PRÜFI / FLIESI choice.
   *
   * This is deliberately NOT a ProgressionAction.
   */
  offerTrackChoice:
    boolean;
};


/**
 * Input to the progression engine.
 */
export type ProgressionInput = {

  learnerId:
    string;

  exerciseId:
    string;

  result:
    ExerciseResult;

  /**
   * Runtime/curriculum may explicitly tell progression that
   * the current block is complete.
   *
   * This is optional because ExerciseResult itself only knows
   * about the current exercise.
   */
  blockCompleted?:
    boolean;

  /**
   * Runtime/curriculum may explicitly tell progression that
   * the whole day is complete.
   *
   * This is optional because ExerciseResult itself only knows
   * about the current exercise.
   */
  dayCompleted?:
    boolean;
};


/* ============================================================
 * DETERMINE PROGRESSION
 * ============================================================
 */

export async function determineProgression(
  input: ProgressionInput
): Promise<ProgressionDecision> {

  const learnerState =
    await getLearnerState(
      input.learnerId
    );


  const signals =
    extractSignals(
      input.result
    );


  /* ----------------------------------------------------------
   * DAY COMPLETION
   *
   * Day completion is a curriculum/runtime decision.
   *
   * It must NOT be inferred merely because an exercise was
   * answered correctly.
   * ----------------------------------------------------------
   */

  if (
    input.dayCompleted === true
  ) {

    return createDecision({

      action:
        "COMPLETE",

      reason:
        "The planned learning sequence for the day has been completed.",

      signals,

      confidence:
        1,

      learnerState,

      completed:
        input.result.completed,

      offerTrackChoice:
        true,
    });
  }


  /* ----------------------------------------------------------
   * BLOCK COMPLETION
   * ----------------------------------------------------------
   */

  if (
    input.blockCompleted === true ||
    input.result.nextAction ===
      "complete_block"
  ) {

    return createDecision({

      action:
        "COMPLETE",

      reason:
        "The current curriculum block has been completed.",

      signals,

      confidence:
        1,

      learnerState,

      completed:
        input.result.completed,

      offerTrackChoice:
        false,
    });
  }


  /* ----------------------------------------------------------
   * EXPLICIT ASSESSMENT DECISION
   * ----------------------------------------------------------
   *
   * The assessment engine may already have enough evidence
   * to recommend the next action.
   */

  switch (
    input.result.nextAction
  ) {

    case "retry":

      return createDecision({

        action:
          "REPEAT",

        reason:
          "The learner should attempt the current exercise again.",

        signals,

        confidence:
          0.95,

        learnerState,

        completed:
          input.result.completed,

        offerTrackChoice:
          false,
      });


    case "remediate":

      return createDecision({

        action:
          "REMEDIATE",

        reason:
          "The learner needs targeted support before continuing.",

        signals,

        confidence:
          0.90,

        learnerState,

        completed:
          input.result.completed,

        offerTrackChoice:
          false,
      });


    case "increase_challenge":

      return createDecision({

        action:
          "PROGRESS",

        reason:
          "The learner demonstrated strong performance and can progress to a more challenging exercise.",

        signals,

        confidence:
          0.88,

        learnerState,

        completed:
          input.result.completed,

        offerTrackChoice:
          false,
      });


    case "decrease_challenge":

      return createDecision({

        action:
          "REMEDIATE",

        reason:
          "The learner needs additional scaffolding before progressing.",

        signals,

        confidence:
          0.88,

        learnerState,

        completed:
          input.result.completed,

        offerTrackChoice:
          false,
      });


    case "continue":

      /*
       * Do not immediately return.
       *
       * We first allow accumulated learner-state evidence
       * to influence progression.
       */

      break;


    //case "complete_block":

      /*
       * Already handled above.
       */

      break;
  }


  /* ----------------------------------------------------------
   * ADAPTIVE LEARNER-STATE DECISION
   * ----------------------------------------------------------
   */

  const adaptiveDecision =
    determineAdaptiveDecision(
      learnerState,
      signals
    );


  if (
    adaptiveDecision
  ) {

    return createDecision({

      ...adaptiveDecision,
      learnerState,

      completed:
        input.result.completed,
    });
  }


  /* ----------------------------------------------------------
   * DEFAULT
   * ----------------------------------------------------------
   */

  return createDecision({

    action:
      "PROGRESS",

    reason:
      "The learner can continue with the planned learning sequence.",

    signals,

    confidence:
      0.70,

    learnerState,

    completed:
      input.result.completed,

    offerTrackChoice:
      false,
  });
}


/* ============================================================
 * ADAPTIVE DECISION
 * ============================================================
 *
 * Learner state influences progression here.
 *
 * This function does NOT generate a remediation exercise.
 *
 * It only decides whether the learner should:
 *
 *   REMEDIATE
 *
 * or:
 *
 *   PROGRESS
 *
 * The curriculum/progression integration layer decides what
 * exercise actually comes next.
 */

function determineAdaptiveDecision(
  learnerState:
    Awaited<
      ReturnType<
        typeof getLearnerState
      >
    >,

  signals:
    DiagnosticSignal[]
):
  Omit<
    ProgressionDecision,
    | "previousState"
    | "nextState"
    | "completed"
  > | null {

  if (
    signals.length === 0
  ) {

    return null;
  }


  /* ----------------------------------------------------------
   * WEAK
   * ----------------------------------------------------------
   */

  const weakSignals =
    signals.filter(
      signal =>
        learnerState.skills[
          signal
        ]?.performance ===
        "weak"
    );


  if (
    weakSignals.length > 0
  ) {

    return {

      action:
        "REMEDIATE",

      reason:
        "The learner is showing weakness in one or more skills assessed by the current exercise.",

      signals:
        weakSignals,

      confidence:
        0.85,

      offerTrackChoice:
        false,
    };
  }


  /* ----------------------------------------------------------
   * DEVELOPING
   * ----------------------------------------------------------
   */

  const developingSignals =
    signals.filter(
      signal =>
        learnerState.skills[
          signal
        ]?.performance ===
        "developing"
    );


  if (
    developingSignals.length >= 2
  ) {

    return {

      action:
        "REMEDIATE",

      reason:
        "Several assessed skills are still developing and require additional support.",

      signals:
        developingSignals,

      confidence:
        0.75,

      offerTrackChoice:
        false,
    };
  }


  /* ----------------------------------------------------------
   * STRONG
   * ----------------------------------------------------------
   */

  const strongSignals =
    signals.filter(
      signal =>
        learnerState.skills[
          signal
        ]?.performance ===
        "strong"
    );


  if (
    strongSignals.length > 0
  ) {

    return {

      action:
        "PROGRESS",

      reason:
        "The learner demonstrates strong performance in the assessed skills.",

      signals:
        strongSignals,

      confidence:
        0.82,

      offerTrackChoice:
        false,
    };
  }


  return null;
}


/* ============================================================
 * RECORD PROGRESSION
 * ============================================================
 *
 * Creates permanent progression history.
 *
 * NOTE:
 *
 * AssessmentResult ID is intentionally optional because
 * ExerciseResult does not contain an assessmentResultId.
 *
 * The caller can provide it when a persisted AssessmentResult
 * exists.
 */

export async function recordProgression(
  learnerId: string,

  exerciseId: string,

  decision: ProgressionDecision,

  assessmentResultId?:
    string
) {

  return prisma.progressionRecord.create({

    data: {

      learnerId,

      exerciseId,

      assessmentResultId,

      action:
        decision.action,

      reason:
        decision.reason,

      previousState:
        decision.previousState,

      nextState:
        decision.nextState,
    },
  });
}


/* ============================================================
 * COMPLETE DAY
 * ============================================================
 *
 * This creates the end-of-day decision.
 *
 * It does NOT automatically start Day 2.
 *
 * Runtime should present:
 *
 *   Continue with PRÜFI
 *
 * OR
 *
 *   Practice with FLIESI
 */

export async function completeDay(
  learnerId: string
): Promise<ProgressionDecision> {

  const learnerState =
    await getLearnerState(
      learnerId
    );


  return createDecision({

    action:
      "COMPLETE",

    reason:
      "The learner has completed the planned learning sequence for the day.",

    signals: [],

    confidence:
      1,

    learnerState,

    completed:
      true,

    offerTrackChoice:
      true,
  });
}


/* ============================================================
 * CONTINUE TO NEXT PRÜFI DAY
 * ============================================================
 *
 * Called after the learner chooses:
 *
 *   Continue with PRÜFI
 *
 *
 * IMPORTANT
 *
 * LearningMode remains LEARN.
 *
 * PRÜFI / FLIESI is not represented by LearningMode.
 */

export async function continueToNextDay(
  learnerId: string
) {

  const learner =
    await prisma.learnerProfile.findUnique({

      where: {
        id:
          learnerId,
      },
    });


  if (
    !learner
  ) {

    throw new Error(
      "Learner profile not found."
    );
  }


  const nextDay =
    learner.currentDay +
    1;


  const updated =
    await prisma.learnerProfile.update({

      where: {
        id:
          learnerId,
      },

      data: {

        currentDay:
          nextDay,

        currentMode:
          "LEARN",

        currentExerciseId:
          null,
      },
    });


  return {

    learnerId,

    day:
      updated.currentDay,

    mode:
      updated.currentMode,

    action:
      "PROGRESS" as const,
  };
}


/* ============================================================
 * PREPARE FLIESI
 * ============================================================
 *
 * IMPORTANT:
 *
 * There is no FLIESI value in LearningMode.
 *
 * Therefore this function does not modify currentMode.
 *
 * It simply tells the runtime/application layer to enter
 * the FLIESI track while preserving the PRÜFI return point.
 */

export async function prepareFliesi(
  learnerId: string
) {

  const learner =
    await prisma.learnerProfile.findUnique({

      where: {
        id:
          learnerId,
      },
    });


  if (
    !learner
  ) {

    throw new Error(
      "Learner profile not found."
    );
  }


  return {

    learnerId,

    track:
      "FLIESI" as const,

    returnDay:
      learner.currentDay,

    action:
      "PROGRESS" as const,

    instruction:
      "Enter FLIESI practice while preserving the learner's PRÜFI return point.",
  };
}


/* ============================================================
 * RETURN FROM FLIESI
 * ============================================================
 *
 * FLIESI does not change the learner's PRÜFI day.
 */

export async function returnFromFliesi(
  learnerId: string
) {

  const learner =
    await prisma.learnerProfile.findUnique({

      where: {
        id:
          learnerId,
      },
    });


  if (
    !learner
  ) {

    throw new Error(
      "Learner profile not found."
    );
  }


  return {

    learnerId,

    track:
      "PRUFI" as const,

    day:
      learner.currentDay,

    mode:
      learner.currentMode,

    action:
      "PROGRESS" as const,
  };
}


/* ============================================================
 * CREATE DECISION
 * ============================================================
 */

function createDecision(
  input: {

    action:
      ProgressionAction;

    reason:
      string;

    signals:
      DiagnosticSignal[];

    confidence:
      number;

    learnerState:
      Awaited<
        ReturnType<
          typeof getLearnerState
        >
      >;

    completed:
      boolean;

    offerTrackChoice:
      boolean;
  }
): ProgressionDecision {

  const previousState =
    buildStateSnapshot(
      input.learnerState
    );


  const nextState =
    buildNextState(
      input.action,
      input.learnerState
    );


  return {

    action:
      input.action,

    reason:
      input.reason,

    signals:
      input.signals,

    confidence:
      clamp(
        input.confidence
      ),

    previousState,

    nextState,

    completed:
      input.completed,

    offerTrackChoice:
      input.offerTrackChoice,
  };
}


/* ============================================================
 * BUILD PREVIOUS STATE
 * ============================================================
 */

function buildStateSnapshot(
  state:
    Awaited<
      ReturnType<
        typeof getLearnerState
      >
    >
):
  JsonValue {

  return {

    strengths:
      toJsonValue(
        state.strengths
      ),

    developing:
      toJsonValue(
        state.developing
      ),

    weaknesses:
      toJsonValue(
        state.weaknesses
      ),

    totalAssessments:
      state.totalAssessments,

    lastAssessmentAt:
      state.lastAssessmentAt
        ? state.lastAssessmentAt.toISOString()
        : null,
  };
}


/* ============================================================
 * BUILD NEXT STATE
 * ============================================================
 */

function buildNextState(
  action:
    ProgressionAction,

  state:
    Awaited<
      ReturnType<
        typeof getLearnerState
      >
    >
):
  JsonValue {

  return {

    progressionAction:
      action,

    strengths:
      toJsonValue(
        state.strengths
      ),

    developing:
      toJsonValue(
        state.developing
      ),

    weaknesses:
      toJsonValue(
        state.weaknesses
      ),
  };
}


/* ============================================================
 * EXTRACT DIAGNOSTIC SIGNALS
 * ============================================================
 */

function extractSignals(
  result:
    ExerciseResult
):
  DiagnosticSignal[] {

  return result.evidence

    .map(
      evidence =>
        evidence.signal
    )

    .filter(
      (
        signal,
        index,
        array
      ) =>
        array.indexOf(
          signal
        ) === index
    );
}


/* ============================================================
 * JSON CONVERSION
 * ============================================================
 *
 * Keeps JSON values safe for Prisma Json fields.
 */

function toJsonValue(
  value:
    unknown
):
  JsonValue {

  if (
    value === null
  ) {

    return null;
  }


  if (
    typeof value ===
    "string"
  ) {

    return value;
  }


  if (
    typeof value ===
    "number"
  ) {

    return Number.isFinite(
      value
    )
      ? value
      : null;
  }


  if (
    typeof value ===
    "boolean"
  ) {

    return value;
  }


  if (
    Array.isArray(
      value
    )
  ) {

    return value.map(
      item =>
        toJsonValue(
          item
        )
    );
  }


  if (
    typeof value ===
    "object"
  ) {

    const output:
      {
        [key: string]:
          JsonValue
      } = {};


    for (
      const [
        key,
        item
      ] of Object.entries(
        value
      )
    ) {

      output[key] =
        toJsonValue(
          item
        );
    }


    return output;
  }


  return null;
}


/* ============================================================
 * CLAMP CONFIDENCE
 * ============================================================
 */

function clamp(
  value:
    number
):
  number {

  if (
    Number.isNaN(
      value
    )
  ) {

    return 0;
  }


  return Math.min(
    1,
    Math.max(
      0,
      value
    )
  );
}