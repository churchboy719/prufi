import { NextResponse } from "next/server";

import { getCurrentSession } from "../../../../../lib/auth/session";
import { getSubscriptionStatus } from "../../../../../lib/subscription/access";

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

    const subscription =
      await getSubscriptionStatus(session.user.id);

    return NextResponse.json({
      success: true,
      ...subscription,
    });
  } catch (error) {
    console.error(
      "Subscription status error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Unable to retrieve subscription status.",
      },
      { status: 500 }
    );
  }
}