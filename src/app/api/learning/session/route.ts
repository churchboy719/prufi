import { NextResponse } from "next/server";

import { getCurrentSession } from "../../../../../lib/auth/session";
import { canAccessLearning } from "../../../../../lib/subscription/access";
import { startLearningSession } from "../../../../../lib/learning/session-engine";

export async function POST() {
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

    const userId = authSession.user.id;

    // --------------------------------------------------------
    // Subscription access
    // --------------------------------------------------------

    const hasAccess =
      await canAccessLearning(userId);

    if (!hasAccess) {
      return NextResponse.json(
        {
          success: false,
          error: "An active subscription is required.",
        },
        { status: 403 }
      );
    }

    // --------------------------------------------------------
    // Learner profile
    // --------------------------------------------------------

    const learnerProfile =
      authSession.user.learnerProfile;

    if (!learnerProfile) {
      return NextResponse.json(
        {
          success: false,
          error: "Learner profile not found.",
        },
        { status: 404 }
      );
    }

    // --------------------------------------------------------
    // Start learning session
    // --------------------------------------------------------

    const session =
      await startLearningSession(
        learnerProfile.id
      );

    // --------------------------------------------------------
    // Response
    // --------------------------------------------------------

    return NextResponse.json(
      {
        success: true,

        session: {
          id: session.id,
          curriculumId:
            session.curriculumId,
          level: session.level,
          day: session.day,
          mode: session.mode,
          status: session.status,
          currentExerciseIndex:
            session.currentExerciseIndex,
          startedAt: session.startedAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "Start learning session error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unable to start learning session.",
      },
      { status: 500 }
    );
  }
}