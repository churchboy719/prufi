import { NextResponse } from "next/server";

import { getCurrentSession } from "../../../../../../../lib/auth/session";
import { prisma } from "../../../../../../../lib/db/prisma";
import { advanceRuntime } from "../../../../../../../lib/learning/runtime-engine";

type RouteContext = {
  params: Promise<{
    sessionId: string;
  }>;
};

export async function POST(
  request: Request,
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
    // Session ID
    // --------------------------------------------------------

    const { sessionId } = await params;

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
    // Verify session ownership
    // --------------------------------------------------------

    const session =
      await prisma.learningSession.findUnique({
        where: {
          id: sessionId,
        },
        include: {
          learner: true,
        },
      });

    if (!session) {
      return NextResponse.json(
        {
          success: false,
          error: "Learning session not found.",
        },
        { status: 404 }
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
        { status: 403 }
      );
    }

    // --------------------------------------------------------
    // Parse request
    // --------------------------------------------------------

    const body = await request.json();

    if (body.action !== "CONTINUE") {
      return NextResponse.json(
        {
          success: false,
          error:
            "Only CONTINUE is supported at this stage.",
        },
        { status: 400 }
      );
    }

    // --------------------------------------------------------
    // Advance runtime
    // --------------------------------------------------------

    const runtime =
      await advanceRuntime(sessionId);

    // --------------------------------------------------------
    // Response
    // --------------------------------------------------------

    return NextResponse.json({
      success: true,
      runtime,
    });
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
      { status: 500 }
    );
  }
}