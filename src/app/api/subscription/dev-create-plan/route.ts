import { NextResponse } from "next/server";
import { prisma } from "../../../../../lib/db/prisma";

export async function POST() {
  try {
    const plan = await prisma.subscriptionPlan.upsert({
      where: {
        name: "PRÜFI Monthly",
      },

      update: {
        description: "Monthly access to PRÜFI learning.",
        price: 999,
        currency: "EUR",
        interval: "MONTHLY",
        isActive: true,
      },

      create: {
        name: "PRÜFI Monthly",
        description: "Monthly access to PRÜFI learning.",
        price: 999,
        currency: "EUR",
        interval: "MONTHLY",
        isActive: true,
      },
    });

    return NextResponse.json({
      success: true,
      plan,
    });
  } catch (error) {
    console.error("Create development plan error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to create subscription plan.",
      },
      { status: 500 }
    );
  }
}