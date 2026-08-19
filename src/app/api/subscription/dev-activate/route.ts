import { NextResponse } from "next/server";

import { getCurrentSession } from "../../../../../lib/auth/session";
import { prisma } from "../../../../../lib/db/prisma";
import { createSubscription } from "../../../../../lib/subscription/service";

export async function POST() {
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

    // --------------------------------------------------------
    // Find development subscription plan
    // --------------------------------------------------------

    const plan = await prisma.subscriptionPlan.findUnique({
      where: {
        name: "PRÜFI Monthly",
      },
    });

    if (!plan) {
      return NextResponse.json(
        {
          success: false,
          error: "PRÜFI Monthly plan does not exist.",
        },
        { status: 404 }
      );
    }

    // --------------------------------------------------------
    // Check existing active subscription
    // --------------------------------------------------------

    const existingSubscription =
      await prisma.subscription.findFirst({
        where: {
          userId: session.user.id,
          status: {
            in: ["ACTIVE", "TRIALING"],
          },
          currentPeriodEnd: {
            gt: new Date(),
          },
        },
      });

    if (existingSubscription) {
      return NextResponse.json({
        success: true,
        message: "User already has an active subscription.",
        subscription: existingSubscription,
      });
    }

    // --------------------------------------------------------
    // Create one-month development subscription
    // --------------------------------------------------------

    const currentPeriodStart = new Date();

    const currentPeriodEnd = new Date(
      currentPeriodStart
    );

    currentPeriodEnd.setMonth(
      currentPeriodEnd.getMonth() + 1
    );

    const subscription = await createSubscription({
      userId: session.user.id,
      planId: plan.id,
      currentPeriodStart,
      currentPeriodEnd,
      provider: "development",
    });

    // --------------------------------------------------------
    // Response
    // --------------------------------------------------------

    return NextResponse.json(
      {
        success: true,

        subscription: {
          id: subscription.id,
          status: subscription.status,
          plan: {
            id: subscription.plan.id,
            name: subscription.plan.name,
            price: subscription.plan.price,
            currency: subscription.plan.currency,
            interval: subscription.plan.interval,
          },
          currentPeriodStart:
            subscription.currentPeriodStart,
          currentPeriodEnd:
            subscription.currentPeriodEnd,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "Development subscription activation error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Unable to activate development subscription.",
      },
      { status: 500 }
    );
  }
}