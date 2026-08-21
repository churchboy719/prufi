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
  chooseCompletionPath,
} from "./runtime-engine";

import {
  processResponse,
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

import type {
  LearnerResponse,
  ExerciseResult,
} from "./exercise-types";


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

  const assessment =
    assessResponse({

      exercise:
        runtimeSubmission.exercise,

      response,

      processed:
        normalizeProcessedResponse(
          processedResponse
        ),
    });


  /* ----------------------------------------------------------
   * 5. Persist AssessmentResult
   *
   * ExerciseResult itself does NOT contain assessmentResultId.
   *
   * The database ID stays here in the orchestration layer.
   * ----------------------------------------------------------
   */

  const attempt =
    await prisma.exerciseAttempt.findFirst({

      where: {

        sessionId:
          session.id,

        exerciseId:
          response.exerciseId,
      },

      orderBy: {

        createdAt:
          "desc",
      },
    });


  let assessmentResultId:
    string | undefined;


  if (attempt) {

    const assessmentResult =
      await prisma.assessmentResult.upsert({

        where: {

          attemptId:
            attempt.id,
        },

        create: {

          learnerId:
            session.learnerId,

          attemptId:
            attempt.id,

          score:
            assessment.score ?? 0,

          passed:
            assessment.correct === true,

          mastery:
            isMastery(
              assessment
            ),

          feedback:
  normalizeFeedback(
    assessment.feedback
  ),

          details:
            buildAssessmentDetails(
              assessment
            ),
        },

        update: {

          score:
            assessment.score ?? 0,

          passed:
            assessment.correct === true,

          mastery:
            isMastery(
              assessment
            ),

          feedback:
  normalizeFeedback(
    assessment.feedback
  ),

          details:
            buildAssessmentDetails(
              assessment
            ),
        },
      });


    assessmentResultId =
      assessmentResult.id;
  }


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