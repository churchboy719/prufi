import { NextResponse } from "next/server";

import { getCurrentSession } from "../../../../../../../lib/auth/session";
import { prisma } from "../../../../../../../lib/db/prisma";

import {
  advanceLearningSession,
  submitLearningResponse,
} from "../../../../../../../lib/learning/learning-orchestrator";

import type {
  LearnerResponse,
} from "../../../../../../../lib/learning/exercise-types";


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
     * Parse request
     * --------------------------------------------------------
     */

    let body: unknown;

    try {

      body =
        await request.json();

    } catch {

      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid JSON request body.",
        },
        {
          status: 400,
        }
      );
    }


    if (
      typeof body !==
      "object" ||
      body === null
    ) {

      return NextResponse.json(
        {
          success: false,
          error:
            "Request body must be an object.",
        },
        {
          status: 400,
        }
      );
    }


    const data =
      body as Record<
        string,
        unknown
      >;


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

  const response: LearnerResponse = {

    sessionId,

    exerciseId:
      data.exerciseId as string,

    type:
      data.type as LearnerResponse["type"],

    value:
      data.value,

    attempt:
      typeof data.attempt === "number"
        ? data.attempt
        : 1,

    submittedAt:
  new Date().toISOString(),
  };


  return response;
}