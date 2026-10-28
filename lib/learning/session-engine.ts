/**
 * PRÜFI — SESSION ENGINE
 *
 * RESPONSIBILITY
 *
 * The session engine manages the lifecycle of a learning session.
 *
 * It answers:
 *
 *   "Which learning session should this learner use?"
 *
 * It is responsible for:
 *
 *   - finding the learner
 *   - validating learner readiness
 *   - resolving the learner's current curriculum
 *   - synchronising curriculum state
 *   - creating a LearningSession
 *   - resuming an existing active session
 *   - initializing runtime for a new session
 *
 * It does NOT:
 *
 *   - evaluate learner responses
 *   - assess grammar
 *   - analyse speech
 *   - analyse images
 *   - determine adaptive difficulty
 *   - determine long-term progression
 *   - generate exercises
 *
 *
 * ARCHITECTURE
 *
 * LearnerProfile
 *       ↓
 * Session Engine
 *       ↓
 * LearningSession
 *       ↓
 * Runtime Engine
 *       ↓
 * Current Exercise
 *
 *
 * PRÜFI and FLIESI
 *
 * Both tracks use the same session infrastructure.
 *
 * The learner's currentMode determines the initial track.
 *
 * The session engine does not decide when the learner switches
 * between PRÜFI and FLIESI.
 *
 * That decision belongs to the runtime/progression layer.
 */

import { prisma } from "../db/prisma";
import { resolveCurriculum } from "./curriculum-resolver";
import { initializeRuntime } from "./runtime-engine";


/* ============================================================
 * TYPES
 * ============================================================
 */

/**
 * The database session returned by Prisma.
 *
 * We intentionally do not duplicate the complete Prisma type here.
 */
type LearningSessionRecord =
  Awaited<
    ReturnType<
      typeof prisma.learningSession.findUnique
    >
  >;


/**
 * Result returned by startLearningSession().
 */
export type StartLearningSessionResult = {

  /**
   * The persistent database session.
   */
  session:
    NonNullable<
      LearningSessionRecord
    >;

  /**
   * The learner's current runtime position.
   */
  runtime:
    Awaited<
      ReturnType<
        typeof initializeRuntime
      >
    >;

  /**
   * Whether this was an existing session being resumed.
   */
  resumed:
    boolean;
};


/* ============================================================
 * START / RESUME LEARNING SESSION
 * ============================================================
 *
 * This is the main entry point used by the API.
 *
 * Behaviour:
 *
 *   1. Find learner
 *   2. Validate learner
 *   3. Find active session
 *   4. Resume it if one exists
 *   5. Otherwise resolve curriculum
 *   6. Synchronise learner curriculum state
 *   7. Create session
 *   8. Initialize runtime
 *   9. Return session + runtime
 *
 * ============================================================
 */

export async function startLearningSession(
  learnerId: string
): Promise<StartLearningSessionResult> {

  /* ----------------------------------------------------------
   * Validate learner ID
   * ----------------------------------------------------------
   */

  if (!learnerId) {

    throw new Error(
      "Learner ID is required."
    );
  }


  /* ----------------------------------------------------------
   * Get learner
   * ----------------------------------------------------------
   */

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


  /* ----------------------------------------------------------
   * Validate learner level
   * ----------------------------------------------------------
   *
   * A learner must have completed the required onboarding
   * information before a curriculum can be resolved.
   */

  if (!learner.level) {

    throw new Error(
      "Learner must complete onboarding first."
    );
  }


  /* ----------------------------------------------------------
   * Resolve learner curriculum
   * ----------------------------------------------------------
   *
   * The curriculum is determined from:
   *
   *   learner.level
   *   learner.currentDay
   *
   * The session does not independently invent a curriculum.
   */

  const resolvedCurriculum =
    resolveCurriculum(

      learner.level,

      learner.currentDay
    );


  /* ----------------------------------------------------------
   * Synchronise learner curriculum state
   * ----------------------------------------------------------
   *
   * LearnerProfile stores the learner's current curriculum.
   *
   * If the curriculum changes because the learner has moved
   * to another level/day, keep the profile synchronized.
   */

  if (
    learner.currentCurriculumId !==
    resolvedCurriculum.id
  ) {

    await prisma.learnerProfile.update({

      where: {
        id:
          learner.id,
      },

      data: {

        currentCurriculumId:
          resolvedCurriculum.id,

        currentExerciseId:
          null,
      },
    });
  }


  /* ----------------------------------------------------------
   * Find existing active session
   * ----------------------------------------------------------
   *
   * A learner should not accidentally create multiple active
   * learning sessions.
   *
   * The newest IN_PROGRESS session is resumed.
   */

  const existingSession =
    await prisma.learningSession.findFirst({

      where: {

        learnerId:
          learner.id,

        status:
          "IN_PROGRESS",
      },

      orderBy: {

        startedAt:
          "desc",
      },
    });


  /* ----------------------------------------------------------
   * Resume existing session
   * ----------------------------------------------------------
   */

  if (
    existingSession &&
    existingSession.curriculumId ===
      resolvedCurriculum.id
  ) {

    const runtime =
      await initializeRuntime(
        existingSession.id
      );


    return {

      session:
        existingSession,

      runtime,

      resumed:
        true,
    };
  }


  if (existingSession) {

    await prisma.learningSession.update({

      where: {
        id:
          existingSession.id,
      },

      data: {
        status:
          "ABANDONED",
      },
    });
  }


  /* ----------------------------------------------------------
   * Create new learning session
   * ----------------------------------------------------------
   *
   * The session inherits:
   *
   *   level
   *   currentDay
   *   currentMode
   *
   * from the learner profile.
   *
   * Runtime position is intentionally NOT written here.
   *
   * initializeRuntime() owns runtime initialization.
   */

  const session =
    await prisma.learningSession.create({

      data: {

        learnerId:
          learner.id,

        curriculumId:
          resolvedCurriculum.id,

        level:
          learner.level,

        day:
          learner.currentDay,

        mode:
          learner.currentMode,

        status:
          "IN_PROGRESS",

        currentExerciseIndex:
          0,
      },
    });


  /* ----------------------------------------------------------
   * Initialize runtime
   * ----------------------------------------------------------
   *
   * This converts the newly-created database session into
   * an actual learning position.
   *
   * Example:
   *
   *   welcome.message
   *
   * or the appropriate initial position defined by runtime.
   */

  const runtime =
    await initializeRuntime(
      session.id
    );


  /* ----------------------------------------------------------
   * Re-read session
   * ----------------------------------------------------------
   *
   * initializeRuntime() persists:
   *
   *   currentBlock
   *   currentStep
   *   runtimeState
   *
   * Re-read the session so the returned session object
   * represents the current database state.
   */

  const initializedSession =
    await prisma.learningSession.findUnique({

      where: {
        id:
          session.id,
      },
    });


  if (!initializedSession) {

    throw new Error(
      "Learning session disappeared after initialization."
    );
  }


  /* ----------------------------------------------------------
   * Return
   * ----------------------------------------------------------
   */

  return {

    session:
      initializedSession,

    runtime,

    resumed:
      false,
  };
}


/* ============================================================
 * GET ACTIVE SESSION
 * ============================================================
 *
 * Useful when the application wants to determine whether the
 * learner already has an active session without creating one.
 *
 * This does NOT initialize or modify runtime.
 * ============================================================
 */

export async function getActiveLearningSession(
  learnerId: string
) {

  if (!learnerId) {

    throw new Error(
      "Learner ID is required."
    );
  }


  return prisma.learningSession.findFirst({

    where: {

      learnerId,

      status:
        "IN_PROGRESS",
    },

    orderBy: {

      startedAt:
        "desc",
    },
  });
}


/* ============================================================
 * GET SESSION
 * ============================================================
 *
 * Retrieves a specific learning session.
 *
 * This function does not perform authentication.
 *
 * Authentication/ownership belongs to the API layer.
 * ============================================================
 */

export async function getLearningSession(
  sessionId: string
) {

  if (!sessionId) {

    throw new Error(
      "Session ID is required."
    );
  }


  const session =
    await prisma.learningSession.findUnique({

      where: {
        id:
          sessionId,
      },
    });


  if (!session) {

    throw new Error(
      "Learning session not found."
    );
  }


  return session;
}


/* ============================================================
 * RESUME SESSION
 * ============================================================
 *
 * Explicit resume helper.
 *
 * Unlike startLearningSession(), this requires the session
 * itself to exist and be IN_PROGRESS.
 * ============================================================
 */

export async function resumeLearningSession(
  sessionId: string
): Promise<StartLearningSessionResult> {

  if (!sessionId) {

    throw new Error(
      "Session ID is required."
    );
  }


  const session =
    await prisma.learningSession.findUnique({

      where: {
        id:
          sessionId,
      },
    });


  if (!session) {

    throw new Error(
      "Learning session not found."
    );
  }


  if (
    session.status !==
    "IN_PROGRESS"
  ) {

    throw new Error(
      "Only an in-progress learning session can be resumed."
    );
  }


  const runtime =
    await initializeRuntime(
      session.id
    );


  const refreshedSession =
    await prisma.learningSession.findUnique({

      where: {
        id:
          session.id,
      },
    });


  if (!refreshedSession) {

    throw new Error(
      "Learning session not found after runtime initialization."
    );
  }


  return {

    session:
      refreshedSession,

    runtime,

    resumed:
      true,
  };
}


/* ============================================================
 * ABANDON SESSION
 * ============================================================
 *
 * Explicitly closes an active session without marking it as
 * successfully completed.
 *
 * This is intentionally separate from progression.
 * ============================================================
 */

export async function abandonLearningSession(
  sessionId: string
) {

  if (!sessionId) {

    throw new Error(
      "Session ID is required."
    );
  }


  const session =
    await prisma.learningSession.findUnique({

      where: {
        id:
          sessionId,
      },
    });


  if (!session) {

    throw new Error(
      "Learning session not found."
    );
  }


  if (
    session.status !==
    "IN_PROGRESS"
  ) {

    return session;
  }


  return prisma.learningSession.update({

    where: {
      id:
        session.id,
    },

    data: {

      status:
        "ABANDONED",
    },
  });
}