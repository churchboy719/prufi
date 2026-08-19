import { NextResponse } from "next/server";

import { getCurrentSession } from "../../../../lib/auth/session";
import {
  getSubscriptionStatus,
  canAccessLearning,
} from "../../../../lib/subscription/access";
import { prisma } from "../../../../lib/db/prisma";

export async function GET() {
  try {
    // --------------------------------------------------------
    // Authentication
    // --------------------------------------------------------

    const session = await getCurrentSession();

    if (!session) {
      return NextResponse.json(
        {
          success: false,
          error: "Not authenticated.",
        },
        { status: 401 }
      );
    }

    const userId = session.user.id;

    // --------------------------------------------------------
    // Learner profile
    // --------------------------------------------------------

    const learnerProfile =
      await prisma.learnerProfile.findUnique({
        where: {
          userId,
        },
      });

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
    // Subscription
    // --------------------------------------------------------

    const subscription =
      await getSubscriptionStatus(userId);

    const learningAccess =
      await canAccessLearning(userId);

    // --------------------------------------------------------
    // Determine next action
    // --------------------------------------------------------

    let nextAction:
      | "COMPLETE_ONBOARDING"
      | "START_SESSION"
      | "SUBSCRIPTION_REQUIRED";

    if (!learnerProfile.level) {
      nextAction = "COMPLETE_ONBOARDING";
    } else if (!learningAccess) {
      nextAction = "SUBSCRIPTION_REQUIRED";
    } else {
      nextAction = "START_SESSION";
    }

    // --------------------------------------------------------
    // Response
    // --------------------------------------------------------

    return NextResponse.json({
      success: true,

      user: {
        id: session.user.id,
        email: session.user.email,
      },

      learner: {
        id: learnerProfile.id,
        level: learnerProfile.level,
        mode: learnerProfile.currentMode,
        currentDay: learnerProfile.currentDay,
        currentCurriculumId:
          learnerProfile.currentCurriculumId,
        currentExerciseId:
          learnerProfile.currentExerciseId,
      },

      subscription,

      access: {
        learning: learningAccess,
      },

      nextAction,
    });
  } catch (error) {
    console.error("Home API error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to load home data.",
      },
      { status: 500 }
    );
  }
}