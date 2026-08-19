import { NextResponse } from "next/server";
import { revokeSession } from "../../../../../lib/auth/session";

export async function POST() {
  try {
    await revokeSession();

    return NextResponse.json({
      success: true,
      message: "Logged out successfully.",
    });
  } catch (error) {
    console.error("Logout error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to log out.",
      },
      { status: 500 }
    );
  }
}