import { NextResponse } from "next/server";

import { getCurrentSession } from "../../../../../../lib/auth/session";
import { prisma } from "../../../../../../lib/db/prisma";
import { initializeRuntime } from "../../../../../../lib/learning/runtime-engine";

type RouteContext = {
  params: Promise<{
    sessionId: string;
  }>;
};

export async function GET(
  _request: Request,
  { params }: RouteContext
) {
  try {
    // --------------------------------------------------------
    // Authentication
    // --------------------------------------------------------

    const authSession = await getCurrentSession();

    if (!authSession) {
      return NextResponse.json(
        {
          success: false,
          error: "Not authenticated.",
        },
        { status: 401 }
      );
    }

    // --------------------------------------------------------
    // Get session ID
    // --------------------------------------------------------

    const { sessionId } = await params;

    // --------------------------------------------------------
    // Validate session ID
    // --------------------------------------------------------

    if (!sessionId) {
      return NextResponse.json(
        {
          success: false,
          error: "Session ID is required.",
        },
        { status: 400 }
      );
    }

    // --------------------------------------------------------
    // Find learning session
    // --------------------------------------------------------

    const learningSession =
      await prisma.learningSession.findUnique({
        where: {
          id: sessionId,
        },
        include: {
          learner: true,
        },
      });

    if (!learningSession) {
      return NextResponse.json(
        {
          success: false,
          error: "Learning session not found.",
        },
        { status: 404 }
      );
    }

    // --------------------------------------------------------
    // Security
    // --------------------------------------------------------

    if (
      learningSession.learner.userId !==
      authSession.user.id
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "You do not have access to this session.",
        },
        { status: 403 }
      );
    }

    // --------------------------------------------------------
    // Initialize / retrieve runtime
    // --------------------------------------------------------

    const runtime =
      await initializeRuntime(sessionId);

    // --------------------------------------------------------
    // Response
    // --------------------------------------------------------

    return NextResponse.json({
      success: true,

      session: {
        id: learningSession.id,
        curriculumId:
          learningSession.curriculumId,
        level: learningSession.level,
        day: learningSession.day,
        mode: learningSession.mode,
        status: learningSession.status,

        currentBlock:
          learningSession.currentBlock,

        currentStep:
          learningSession.currentStep,

        runtimeState:
          learningSession.runtimeState,
      },

      runtime,
    });
  } catch (error) {
    console.error(
      "Get learning runtime error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unable to retrieve learning runtime.",
      },
      { status: 500 }
    );
  }
}