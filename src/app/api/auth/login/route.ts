import { NextResponse } from "next/server";
import { prisma } from "../../../../../lib/db/prisma";
import { verifyPassword } from "../../../../../lib/auth/password";
import { createSession } from "../../../../../lib/auth/session";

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

    // --------------------------------------------------------
    // Find user
    // --------------------------------------------------------

    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    // Do not reveal whether the email exists.
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid email or password.",
        },
        { status: 401 }
      );
    }

    // --------------------------------------------------------
    // Verify password
    // --------------------------------------------------------

    const passwordValid = await verifyPassword(
      password,
      user.passwordHash
    );

    if (!passwordValid) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid email or password.",
        },
        { status: 401 }
      );
    }

    // --------------------------------------------------------
    // Create authenticated session
    // --------------------------------------------------------

    const session = await createSession(user.id);

    // --------------------------------------------------------
    // Return safe user information
    // --------------------------------------------------------

    return NextResponse.json(
      {
        success: true,

        user: {
          id: user.id,
          email: user.email,
        },

        session: {
          expiresAt: session.expiresAt,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Login error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to log in.",
      },
      { status: 500 }
    );
  }
}