import { NextResponse } from "next/server";
import { prisma } from "../../../../../lib/db/prisma";
import { hashPassword } from "../../../../../lib/auth/password";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const password =
      typeof body.password === "string"
        ? body.password
        : "";

    // --------------------------------------------------------
    // Validate input
    // --------------------------------------------------------

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          error: "Email and password are required.",
        },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        {
          success: false,
          error: "Password must contain at least 8 characters.",
        },
        { status: 400 }
      );
    }

    // --------------------------------------------------------
    // Check whether the account already exists
    // --------------------------------------------------------

    const existingUser = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          error: "An account with this email already exists.",
        },
        { status: 409 }
      );
    }

    // --------------------------------------------------------
    // Hash password
    // --------------------------------------------------------

    const passwordHash = await hashPassword(password);

    // --------------------------------------------------------
    // Create User + LearnerProfile
    // --------------------------------------------------------
    //
    // Level intentionally starts as null.
    // The learner's level will be determined during onboarding
    // or assessment.
    //

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,

        learnerProfile: {
          create: {
            level: null,
            currentMode: "LEARN",
            currentDay: 1,
          },
        },
      },

      include: {
        learnerProfile: true,
      },
    });

    // --------------------------------------------------------
    // Return safe account information
    // --------------------------------------------------------
    //
    // Never return passwordHash.
    //

    return NextResponse.json(
      {
        success: true,

        user: {
          id: user.id,
          email: user.email,
        },

        learnerProfile: user.learnerProfile
          ? {
              id: user.learnerProfile.id,
              level: user.learnerProfile.level,
              currentMode: user.learnerProfile.currentMode,
              currentDay: user.learnerProfile.currentDay,
            }
          : null,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to create account.",
      },
      { status: 500 }
    );
  }
}