import { NextResponse } from "next/server";
import { getCurrentSession } from "../../../../../lib/auth/session";

export async function GET() {
  try {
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

    return NextResponse.json({
      success: true,
      user: {
        id: session.user.id,
        email: session.user.email,
      },
      learnerProfile: session.user.learnerProfile
        ? {
            id: session.user.learnerProfile.id,
            level: session.user.learnerProfile.level,
            currentMode:
              session.user.learnerProfile.currentMode,
            currentDay:
              session.user.learnerProfile.currentDay,
          }
        : null,
    });
  } catch (error) {
    console.error("Authentication check failed:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to verify authentication.",
      },
      { status: 500 }
    );
  }
}