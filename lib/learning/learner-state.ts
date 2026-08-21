/**
 * PRÜFI — LEARNER STATE
 *
 * RESPONSIBILITY
 *
 * Learner State is the persistent learning picture of a learner.
 *
 * It answers:
 *
 *   "What do we currently know about this learner?"
 *
 * It is built from:
 *
 *   - diagnostic evidence
 *   - exercise attempts
 *   - assessment results
 *   - progression history
 *
 *
 * It does NOT:
 *
 *   - evaluate raw answers
 *   - generate exercises
 *   - decide the next exercise
 *   - control runtime
 *   - transcribe audio
 *   - read images
 *
 *
 * FLOW
 *
 *   AssessmentResult
 *        ↓
 *   Learner State
 *        ↓
 *   Progression Engine
 *        ↓
 *   Runtime
 */


/* ============================================================
 * IMPORTS
 * ============================================================
 */

import { prisma } from "../db/prisma";

import type {
  DiagnosticSignal,
  ExerciseResult,
} from "./exercise-types";


/* ============================================================
 * TYPES
 * ============================================================
 */

export type SkillPerformance =
  | "unknown"
  | "weak"
  | "developing"
  | "strong";


export type LearnerSkillState = {

  performance:
    SkillPerformance;

  score:
    number;

  attempts:
    number;

  correct:
    number;

  lastScore:
    number | null;

  confidence:
    number;

  lastUpdatedAt:
    Date | null;
};


export type LearnerSkills = {

  [signal: string]:
    LearnerSkillState;
};


export type LearnerState = {

  learnerId:
    string;

  level:
    string | null;

  currentDay:
    number;

  currentMode:
    string;

  currentCurriculumId:
    string | null;

  currentExerciseId:
    string | null;

  skills:
    LearnerSkills;

  strengths:
    string[];

  developing:
    string[];

  weaknesses:
    string[];

  totalAssessments:
    number;

  lastAssessmentAt:
    Date | null;
};


/**
 * Input used when new assessment evidence arrives.
 */
export type LearnerStateUpdateInput = {

  learnerId:
    string;

  exerciseId:
    string;

  result:
    ExerciseResult;
};


/* ============================================================
 * GET LEARNER STATE
 * ============================================================
 *
 * Reconstructs the learner's current state from persisted
 * assessment results.
 */

export async function getLearnerState(
  learnerId: string
): Promise<LearnerState> {

  const learner =
    await prisma.learnerProfile.findUnique({

      where: {
        id:
          learnerId,
      },
    });


  if (!learner) {

    throw new Error(
      "Learner profile not found."
    );
  }


  const assessmentResults =
    await prisma.assessmentResult.findMany({

      where: {
        learnerId,
      },

      orderBy: {
        createdAt:
          "asc",
      },
    });


  const skills:
    LearnerSkills = {};


  for (
    const result
    of assessmentResults
  ) {

    applyAssessmentToSkillState(
      skills,
      result.details,
      result.score,
      result.createdAt
    );
  }


  const categories =
    classifySkills(
      skills
    );


  return {

    learnerId:
      learner.id,

    level:
      learner.level,

    currentDay:
      learner.currentDay,

    currentMode:
      String(
        learner.currentMode
      ),

    currentCurriculumId:
      learner.currentCurriculumId,

    currentExerciseId:
      learner.currentExerciseId,

    skills,

    strengths:
      categories.strengths,

    developing:
      categories.developing,

    weaknesses:
      categories.weaknesses,

    totalAssessments:
      assessmentResults.length,

    lastAssessmentAt:
      assessmentResults.length > 0
        ? assessmentResults[
            assessmentResults.length - 1
          ].createdAt
        : null,
  };
}


/* ============================================================
 * UPDATE LEARNER STATE
 * ============================================================
 *
 * Learner state itself is primarily derived from AssessmentResult.
 *
 * This function therefore:
 *
 *   1. verifies the learner exists
 *   2. updates the learner's current exercise
 *   3. returns the reconstructed state
 *
 * The assessment result should already have been persisted by
 * the assessment layer.
 */

export async function updateLearnerState(
  input:
    LearnerStateUpdateInput
): Promise<LearnerState> {

  const learner =
    await prisma.learnerProfile.findUnique({

      where: {
        id:
          input.learnerId,
      },
    });


  if (!learner) {

    throw new Error(
      "Learner profile not found."
    );
  }


  await prisma.learnerProfile.update({

    where: {
      id:
        input.learnerId,
    },

    data: {

      currentExerciseId:
        input.exerciseId,
    },
  });


  return getLearnerState(
    input.learnerId
  );
}


/* ============================================================
 * APPLY ASSESSMENT
 * ============================================================
 *
 * Converts persisted assessment evidence into skill state.
 *
 * IMPORTANT:
 *
 * Learner State does not decide whether an answer is correct.
 *
 * That decision already happened in Assessment Engine.
 */

function applyAssessmentToSkillState(
  skills:
    LearnerSkills,

  details:
    unknown,

  score:
    number,

  createdAt:
    Date
): void {

  const signals =
    extractSignalsFromDetails(
      details
    );


  /*
   * If assessment details contain no diagnostic signals,
   * there is nothing skill-specific to update.
   */

  if (
    signals.length === 0
  ) {

    return;
  }


  for (
    const signal
    of signals
  ) {

    const existing =
      skills[signal];


    const attempts =
      existing
        ? existing.attempts + 1
        : 1;


    const previousCorrect =
      existing
        ? existing.correct
        : 0;


    /*
     * Treat >= 0.6 as successful evidence.
     *
     * This is intentionally modest because Learner State
     * should accumulate evidence rather than make a CEFR
     * judgment from one exercise.
     */

    const correct =
      score >= 0.6
        ? previousCorrect + 1
        : previousCorrect;


    const averageScore =
      existing
        ? (
            (
              existing.score *
              existing.attempts
            ) +
            score
          ) /
          attempts
        : score;


    skills[signal] = {

      performance:
        performanceFromScore(
          averageScore,
          attempts
        ),

      score:
        averageScore,

      attempts,

      correct,

      lastScore:
        score,

      confidence:
        calculateConfidence(
          attempts,
          averageScore
        ),

      lastUpdatedAt:
        createdAt,
    };
  }
}


/* ============================================================
 * EXTRACT SIGNALS
 * ============================================================
 *
 * AssessmentResult.details is Json.
 *
 * We deliberately keep this tolerant because the assessment
 * engine may store different detail structures for:
 *
 *   grammar
 *   reading
 *   listening
 *   writing
 *   speaking
 *   image tasks
 *   speech tasks
 */

function extractSignalsFromDetails(
  details:
    unknown
): DiagnosticSignal[] {

  if (
    !details ||
    typeof details !== "object"
  ) {

    return [];
  }


  const data =
    details as Record<
      string,
      unknown
    >;


  const possibleSignals =
    data["signals"];


  if (
    Array.isArray(
      possibleSignals
    )
  ) {

    return possibleSignals
      .filter(
        (
          signal
        ): signal is DiagnosticSignal =>
          typeof signal ===
          "string"
      );
  }


  const signal =
    data["signal"];


  if (
    typeof signal ===
    "string"
  ) {

    return [
      signal as DiagnosticSignal
    ];
  }


  return [];
}


/* ============================================================
 * PERFORMANCE CLASSIFICATION
 * ============================================================
 *
 * This is a learning-state classification.
 *
 * It is NOT a CEFR classification.
 */

function performanceFromScore(
  score:
    number,

  attempts:
    number
):
  SkillPerformance {

  if (
    attempts <= 0
  ) {

    return "unknown";
  }


  if (
    score < 0.50
  ) {

    return "weak";
  }


  if (
    score < 0.75
  ) {

    return "developing";
  }


  return "strong";
}


/* ============================================================
 * CONFIDENCE
 * ============================================================
 *
 * More evidence = greater confidence.
 *
 * Confidence does not mean language level.
 */

function calculateConfidence(
  attempts:
    number,

  score:
    number
):
  number {

  const evidenceConfidence =
    Math.min(
      1,
      attempts / 5
    );


  const performanceConfidence =
    Math.abs(
      score - 0.5
    ) * 2;


  return clamp(
    (
      evidenceConfidence +
      performanceConfidence
    ) / 2
  );
}


/* ============================================================
 * CLASSIFY SKILLS
 * ============================================================
 */

function classifySkills(
  skills:
    LearnerSkills
) {

  const strengths:
    string[] = [];

  const developing:
    string[] = [];

  const weaknesses:
    string[] = [];


  for (
    const [
      signal,
      state
    ]
    of Object.entries(
      skills
    )
  ) {

    switch (
      state.performance
    ) {

      case "strong":

        strengths.push(
          signal
        );

        break;


      case "developing":

        developing.push(
          signal
        );

        break;


      case "weak":

        weaknesses.push(
          signal
        );

        break;
    }
  }


  return {

    strengths,

    developing,

    weaknesses,
  };
}


/* ============================================================
 * GET SKILL
 * ============================================================
 */

export async function getLearnerSkill(
  learnerId:
    string,

  signal:
    DiagnosticSignal
): Promise<
  LearnerSkillState
> {

  const state =
    await getLearnerState(
      learnerId
    );


  return (
    state.skills[
      signal
    ] ?? {

      performance:
        "unknown",

      score:
        0,

      attempts:
        0,

      correct:
        0,

      lastScore:
        null,

      confidence:
        0,

      lastUpdatedAt:
        null,
    }
  );
}


/* ============================================================
 * HAS WEAKNESS
 * ============================================================
 */

export async function learnerHasWeakness(
  learnerId:
    string,

  signal:
    DiagnosticSignal
):
  Promise<boolean> {

  const skill =
    await getLearnerSkill(
      learnerId,
      signal
    );


  return (
    skill.performance ===
    "weak"
  );
}


/* ============================================================
 * HAS STRENGTH
 * ============================================================
 */

export async function learnerHasStrength(
  learnerId:
    string,

  signal:
    DiagnosticSignal
):
  Promise<boolean> {

  const skill =
    await getLearnerSkill(
      learnerId,
      signal
    );


  return (
    skill.performance ===
    "strong"
  );
}


/* ============================================================
 * JSON HELPERS
 * ============================================================
 */

function clamp(
  value:
    number
):
  number {

  return Math.min(
    1,
    Math.max(
      0,
      value
    )
  );
}