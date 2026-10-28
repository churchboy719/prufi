import { NextResponse } from "next/server";

import { getCurrentSession } from "../../../../../lib/auth/session";
import { canAccessLearning } from "../../../../../lib/subscription/access";
import { startLearningSession } from "../../../../../lib/learning/session-engine";

export async function POST() {
  try {
    // --------------------------------------------------------
    // Authentication
    // --------------------------------------------------------

    const authSession =
      await getCurrentSession();

    if (!authSession) {
      return NextResponse.json(
        {
          success: false,
          error: "Not authenticated.",
        },
        { status: 401 }
      );
    }

    const userId =
      authSession.user.id;

    // --------------------------------------------------------
    // Subscription access
    // --------------------------------------------------------

    const hasAccess =
      await canAccessLearning(userId);

    if (!hasAccess) {
      return NextResponse.json(
        {
          success: false,
          error:
            "An active subscription is required.",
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
          error:
            "Learner profile not found.",
        },
        { status: 404 }
      );
    }

    // --------------------------------------------------------
    // Start / resume learning session
    // --------------------------------------------------------

    const result =
      await startLearningSession(
        learnerProfile.id
      );

    const session =
      result.session;

    const runtime =
      result.runtime;

    // --------------------------------------------------------
    // Response
    // --------------------------------------------------------

    return NextResponse.json(
      {
        success: true,

        resumed:
          result.resumed,

        session: {
          id:
            session.id,

          curriculumId:
            session.curriculumId,

          level:
            session.level,

          day:
            session.day,

          mode:
            session.mode,

          status:
            session.status,

          currentExerciseIndex:
            session.currentExerciseIndex,

          currentBlock:
            session.currentBlock,

          currentStep:
            session.currentStep,

          startedAt:
            session.startedAt,
        },

        runtime,
      },

      {
        status:
          result.resumed
            ? 200
            : 201,
      }
    );
  } catch (error) {
    console.error(
      "Start learning session error:",
      error
    );

    const message =
      error instanceof Error
        ? error.message
        : "Unable to start learning session.";

    if (message === "Learner must complete onboarding first.") {
      return NextResponse.json(
        {
          success: false,
          error: "Onboarding is required.",
        },
        { status: 403 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}