import { NextResponse } from "next/server";
import { getCurrentSession } from "../../../../lib/auth/session";
import { prisma } from "../../../../lib/db/prisma";

const VALID_LEVELS = [
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
];

const VALID_MODES = [
  "LEARN",
  "PERFORM",
];

const VALID_SUPPORT_LANGUAGES = [
  "en",
  "fr",
  "es",
  "tr",
  "ar",
];

export async function GET() {
  try {
    // --------------------------------------------------------
    // Get authenticated user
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

    // --------------------------------------------------------
    // Get learner profile
    // --------------------------------------------------------

    const learnerProfile =
      await prisma.learnerProfile.findUnique({
        where: {
          userId: session.user.id,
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

    return NextResponse.json({
      success: true,

      onboarding: {
        completed: learnerProfile.level !== null,
      },

      learnerProfile: {
        id: learnerProfile.id,
        level: learnerProfile.level,
        currentMode: learnerProfile.currentMode,
        currentDay: learnerProfile.currentDay,
        currentCurriculumId:
          learnerProfile.currentCurriculumId,
        currentExerciseId:
          learnerProfile.currentExerciseId,
      },
    });
  } catch (error) {
    console.error("Onboarding GET error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to load onboarding information.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    // --------------------------------------------------------
    // Get authenticated user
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

    // --------------------------------------------------------
    // Parse request
    // --------------------------------------------------------

    const body = await request.json();

    const level =
      typeof body.level === "string"
        ? body.level.trim().toUpperCase()
        : "";

    const currentMode =
      typeof body.currentMode === "string"
        ? body.currentMode.trim().toUpperCase()
        : "LEARN";

    const currentCurriculumId =
      typeof body.currentCurriculumId === "string"
        ? body.currentCurriculumId.trim()
        : null;

    const supportLanguage =
      typeof body.supportLanguage === "string"
        ? body.supportLanguage.trim().toLowerCase()
        : "en";

    // --------------------------------------------------------
    // Validate level
    // --------------------------------------------------------

    if (!VALID_LEVELS.includes(level)) {
      return NextResponse.json(
        {
          success: false,
          error:
            "A valid German level is required: A1, A2, B1, B2, C1, or C2.",
        },
        { status: 400 }
      );
    }

    // --------------------------------------------------------
    // Validate learning mode
    // --------------------------------------------------------

    if (!VALID_SUPPORT_LANGUAGES.includes(supportLanguage)) {
      return NextResponse.json(
        {
          success: false,
          error: "A valid support language is required.",
        },
        { status: 400 }
      );
    }

    if (!VALID_MODES.includes(currentMode)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid learning mode.",
        },
        { status: 400 }
      );
    }

    // --------------------------------------------------------
    // Update learner profile
    // --------------------------------------------------------

    const learnerProfile =
      await prisma.learnerProfile.update({
        where: {
          userId: session.user.id,
        },

        data: {
          level,
          supportLanguage,
          currentMode:
            currentMode as "LEARN" | "PERFORM",
          currentDay: 1,
          currentCurriculumId,
          currentExerciseId: null,
        },
      });

    // --------------------------------------------------------
    // Return updated learner state
    // --------------------------------------------------------

    return NextResponse.json(
      {
        success: true,

        onboarding: {
          completed: true,
        },

        learnerProfile: {
          id: learnerProfile.id,
          level: learnerProfile.level,
          currentMode: learnerProfile.currentMode,
          currentDay: learnerProfile.currentDay,
          currentCurriculumId:
            learnerProfile.currentCurriculumId,
          currentExerciseId:
            learnerProfile.currentExerciseId,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Onboarding POST error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to complete onboarding.",
      },
      { status: 500 }
    );
  }
}