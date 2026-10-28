import { NextResponse } from "next/server";

import { getCurrentSession } from "../../../../../../../lib/auth/session";
import { prisma } from "../../../../../../../lib/db/prisma";

import {
  advanceLearningSession,
  submitLearningResponse,
  retrySavedAssessment,
  selectEndOfDayPath,
} from "../../../../../../../lib/learning/learning-orchestrator";

import type {
  LearnerResponse,
} from "../../../../../../../lib/learning/exercise-types";

import { localAudioStorage } from "../../../../../../../lib/learning/audio-storage";

import { getExerciseForSession } from "../../../../../../../lib/learning/response-engine";
/* ============================================================
 * TYPES
 * ============================================================
 */

type RouteContext = {
  params: Promise<{
    sessionId: string;
  }>;
};


/* ============================================================
 * POST
 * ============================================================
 *
 * Supported actions:
 *
 *   CONTINUE
 *   SUBMIT_RESPONSE
 *
 * CONTINUE
 * ----------
 * Used for informational/message content that does not require
 * a learner answer.
 *
 * SUBMIT_RESPONSE
 * ---------------
 * Used for actual exercises.
 *
 * ============================================================
 */

export async function POST(
  request: Request,
  { params }: RouteContext
) {

  try {

    /* --------------------------------------------------------
     * Authentication
     * --------------------------------------------------------
     */

    const authSession =
      await getCurrentSession();


    if (!authSession) {

      return NextResponse.json(
        {
          success: false,
          error:
            "Not authenticated.",
        },
        {
          status: 401,
        }
      );
    }


    /* --------------------------------------------------------
     * Session ID
     * --------------------------------------------------------
     */

    const { sessionId } =
      await params;


    if (!sessionId) {

      return NextResponse.json(
        {
          success: false,
          error:
            "Session ID is required.",
        },
        {
          status: 400,
        }
      );
    }


    /* --------------------------------------------------------
     * Verify session ownership
     * --------------------------------------------------------
     */

    const session =
      await prisma.learningSession.findUnique({

        where: {
          id:
            sessionId,
        },

        include: {
          learner: true,
        },
      });


    if (!session) {

      return NextResponse.json(
        {
          success: false,
          error:
            "Learning session not found.",
        },
        {
          status: 404,
        }
      );
    }


    if (
      session.learner.userId !==
      authSession.user.id
    ) {

      return NextResponse.json(
        {
          success: false,
          error:
            "You do not have access to this session.",
        },
        {
          status: 403,
        }
      );
    }


    /* --------------------------------------------------------
     * Verify session is active
     * --------------------------------------------------------
     */

    if (
      session.status !==
      "IN_PROGRESS"
    ) {

      return NextResponse.json(
        {
          success: false,
          error:
            "This learning session is no longer active.",
        },
        {
          status: 409,
        }
      );
    }


   /* --------------------------------------------------------
 * Parse request: JSON or multipart audio
 * --------------------------------------------------------
 */

let body: unknown;
let audioFile: File | null = null;
let audioDurationSeconds = 0;

const contentType = request.headers.get("content-type") ?? "";

if (contentType.includes("multipart/form-data")) {
  let formData: FormData;

  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid form-data request.",
      },
      { status: 400 }
    );
  }

  const action = formData.get("action");
  const exerciseId = formData.get("exerciseId");
  const type = formData.get("type");
  const duration = Number(formData.get("durationSeconds"));
  const file = formData.get("audio");

  if (
    action !== "SUBMIT_RESPONSE" ||
    typeof exerciseId !== "string" ||
    typeof type !== "string" ||
    type !== "voice"
  ) {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid audio submission.",
      },
      { status: 400 }
    );
  }

  if (!(file instanceof File)) {
    return NextResponse.json(
      {
        success: false,
        error: "An audio recording is required.",
      },
      { status: 400 }
    );
  }

  if (
    !Number.isFinite(duration) ||
    duration <= 0 ||
    duration > 240
  ) {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid recording duration.",
      },
      { status: 400 }
    );
  }

  audioFile = file;
  audioDurationSeconds = duration;

  body = {
    action,
    exerciseId,
    type,
    durationSeconds: duration,
  };
} else if (contentType.includes("application/json")) {
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid JSON request body.",
      },
      { status: 400 }
    );
  }
} else {
  return NextResponse.json(
    {
      success: false,
      error: "Unsupported request content type.",
    },
    { status: 415 }
  );
}

if (
  typeof body !== "object" ||
  body === null ||
  Array.isArray(body)
) {
  return NextResponse.json(
    {
      success: false,
      error: "Request body must be an object.",
    },
    { status: 400 }
  );
}

const data = body as Record<string, unknown>;

/* --------------------------------------------------------
 * Retry an existing assessment — JSON requests only
 * --------------------------------------------------------
 */

if (data.action === "RETRY_ASSESSMENT") {
  if (audioFile) {
    return NextResponse.json(
      {
        success: false,
        error: "Assessment retry must use JSON.",
      },
      { status: 400 }
    );
  }

  const attemptId =
    typeof data.attemptId === "string"
      ? data.attemptId
      : "";

  if (!attemptId) {
    return NextResponse.json(
      {
        success: false,
        error: "attemptId is required.",
      },
      { status: 400 }
    );
  }

  const attempt = await prisma.exerciseAttempt.findUnique({
    where: { id: attemptId },
    select: {
      id: true,
      sessionId: true,
      learnerId: true,
    },
  });

  if (
    !attempt ||
    attempt.sessionId !== sessionId ||
    attempt.learnerId !== session.learnerId
  ) {
    return NextResponse.json(
      {
        success: false,
        error: "Saved attempt not found for this session.",
      },
      { status: 404 }
    );
  }

  const result = await retrySavedAssessment(attempt.id);

  return NextResponse.json({
    success: true,
    action: "RETRY_ASSESSMENT",
    ...result,
  });
}

    /* ========================================================
     * CONTINUE
     * ========================================================
     *
     * Used for messages/instructional content.
     *
     * Example:
     *
     *   welcome.message
     *       ↓
     *   CONTINUE
     *       ↓
     *   diagnostic.introduction
     *
     * ========================================================
     */

    if (data.action === "SELECT_PATH") {
      const choice = data.choice;

      if (
        choice !== "continue_prufi" &&
        choice !== "practice_fliesi"
      ) {
        return NextResponse.json(
          {
            success: false,
            error: "A valid end-of-day choice is required.",
          },
          { status: 400 }
        );
      }

      const runtime = await selectEndOfDayPath(
        sessionId,
        choice
      );

      return NextResponse.json({
        success: true,
        action: "SELECT_PATH",
        runtime,
      });
    }

    if (
      data.action ===
      "CONTINUE"
    ) {

      const runtime =
        await advanceLearningSession(
          sessionId
        );


      return NextResponse.json(
        {
          success: true,

          action:
            "CONTINUE",

          runtime,
        },
        {
          status: 200,
        }
      );
    }


    /* ========================================================
     * SUBMIT RESPONSE
     * ========================================================
     */

    if (
      data.action !==
      "SUBMIT_RESPONSE"
    ) {

      return NextResponse.json(
        {
          success: false,
          error:
            'Invalid action. Use "CONTINUE" or "SUBMIT_RESPONSE".',
        },
        {
          status: 400,
        }
      );
    }

    
/* --------------------------------------------------------
 * VOICE SUBMISSION
 * --------------------------------------------------------
 */

if (audioFile) {
  if (
    typeof data.exerciseId !== "string" ||
    data.exerciseId.length === 0
  ) {
    return NextResponse.json(
      { success: false, error: "exerciseId is required." },
      { status: 400 }
    );
  }

  let currentExercise;

  try {
    currentExercise = await getExerciseForSession(sessionId);
  } catch (error) {
    console.error("[PRÜFI] Could not resolve voice exercise:", error);

    return NextResponse.json(
      { success: false, error: "The current exercise could not be loaded." },
      { status: 409 }
    );
  }

  const exerciseResponse = currentExercise.response;

  if (
    currentExercise.id !== data.exerciseId ||
    !exerciseResponse ||
    exerciseResponse.type !== "voice"
  ) {
    return NextResponse.json(
      {
        success: false,
        error: "This is not the active speaking exercise.",
      },
      { status: 409 }
    );
  }

  let storedAudio: Awaited<
    ReturnType<typeof localAudioStorage.save>
  > | null = null;

  try {
    const bytes = Buffer.from(await audioFile.arrayBuffer());

    storedAudio = await localAudioStorage.save({
      learnerId: session.learnerId,
      sessionId,
      mimeType: audioFile.type,
      bytes,
    });

    const previousAttempts = await prisma.exerciseAttempt.count({
      where: {
        learnerId: session.learnerId,
        sessionId,
        exerciseId: currentExercise.id,
      },
    });

    if (previousAttempts >= 2) {
      await localAudioStorage.remove(storedAudio.key);

      return NextResponse.json(
        {
          success: false,
          error: "The maximum number of attempts has been reached.",
        },
        { status: 409 }
      );
    }

    const attempt = await prisma.exerciseAttempt.create({
      data: {
        learnerId: session.learnerId,
        sessionId,
        exerciseId: currentExercise.id,
        status: "SUBMITTED",
        answer: {
          type: "voice",
          audioKey: storedAudio.key,
          mimeType: storedAudio.mimeType,
          sizeBytes: storedAudio.sizeBytes,
          durationSeconds: audioDurationSeconds,
          attempt: previousAttempts + 1,
        },
      },
    });

    return NextResponse.json(
      {
        success: true,
        action: "SUBMIT_RESPONSE",
        attemptId: attempt.id,
        assessment: {
          completed: false,
          correct: false,
          score: 0,
          nextAction: "pending",
          assessmentStatus: "pending",
          assessmentMethod: "ai",
          feedback:
            "Deine Aufnahme wurde gespeichert. Die Sprachbewertung steht noch aus.",
        },
      },
      { status: 202 }
    );
  } catch (error) {
    if (storedAudio) {
      try {
        await localAudioStorage.remove(storedAudio.key);
      } catch (cleanupError) {
        console.error(
          "[PRÜFI] Audio cleanup failed:",
          cleanupError
        );
      }
    }

    console.error("[PRÜFI] Voice submission failed:", error);

    return NextResponse.json(
      {
        success: false,
        error: "The recording could not be saved.",
      },
      { status: 500 }
    );
  }
}



    /* --------------------------------------------------------
     * Validate response fields
     * --------------------------------------------------------
     */

    if (
      typeof data.exerciseId !==
      "string" ||
      data.exerciseId.length === 0
    ) {

      return NextResponse.json(
        {
          success: false,
          error:
            "exerciseId is required.",
        },
        {
          status: 400,
        }
      );
    }


    if (
      typeof data.type !==
      "string" ||
      data.type.length === 0
    ) {

      return NextResponse.json(
        {
          success: false,
          error:
            "Response type is required.",
        },
        {
          status: 400,
        }
      );
    }


    /* --------------------------------------------------------
     * Construct LearnerResponse
     * --------------------------------------------------------
     *
     * We deliberately keep value as unknown here.
     *
     * The exercise contract determines what shape of response
     * is valid, while runtime/assessment handles the semantic
     * processing.
     * --------------------------------------------------------
     */

    const response =
      buildLearnerResponse(
        sessionId,
        data
      );


    /* --------------------------------------------------------
     * Submit through orchestrator
     * --------------------------------------------------------
     */

    const result =
      await submitLearningResponse(
        response
      );


    /* --------------------------------------------------------
     * Response
     * --------------------------------------------------------
     */

    return NextResponse.json(
      {
        success: true,

        action:
          "SUBMIT_RESPONSE",

        sessionId,

        attemptId: result.attemptId,

        runtime:
          result.runtime,

        assessment:
          result.assessment ?? null,

        progression:
          result.progression ?? null,
      },
      {
        status: 200,
      }
    );

  } catch (error) {

    console.error(
      "Learning session response error:",
      error
    );


    return NextResponse.json(
      {
        success: false,

        error:
          error instanceof Error
            ? error.message
            : "Unable to process response.",
      },
      {
        status: 500,
      }
    );
  }
}


/* ============================================================
 * BUILD LEARNER RESPONSE
 * ============================================================
 *
 * Converts untrusted HTTP data into the LearnerResponse
 * contract used by the learning engine.
 *
 * ============================================================
 */
function buildLearnerResponse(
  sessionId: string,
  data: Record<string, unknown>
): LearnerResponse {
  if (
    typeof data.exerciseId !== "string" ||
    data.exerciseId.trim().length === 0
  ) {
    throw new Error("A valid exerciseId is required.");
  }

  const allowedTypes = [
    "text",
    "choice",
    "matching",
    "ordering",
    "boolean",
  ] as const;

  if (
    typeof data.type !== "string" ||
    !allowedTypes.includes(
      data.type as (typeof allowedTypes)[number]
    )
  ) {
    throw new Error("Invalid response type.");
  }

  return {
    sessionId,
    exerciseId: data.exerciseId,
    type: data.type as LearnerResponse["type"],
    value: data.value,
    attempt: 1, // Placeholder only; the server must replace this.
    submittedAt: new Date().toISOString(),
  };
}