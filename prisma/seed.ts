import { PrismaClient } from "../src/generated/prisma/client";
import argon2 from "argon2";

const prisma = new PrismaClient();

const DEV_EMAIL = "dev@prufi.local";
const DEV_PASSWORD = "PrufiDev123!";

async function main() {
  console.log("🌱 Seeding PRÜFI development data...");

  // ============================================================
  // PASSWORD HASH
  // ============================================================

  const passwordHash =
    await argon2.hash(DEV_PASSWORD);

  // ============================================================
  // SUBSCRIPTION PLAN
  // ============================================================

  const monthlyPlan =
    await prisma.subscriptionPlan.upsert({
      where: {
        name: "PRÜFI Monthly",
      },

      update: {
        description:
          "Monthly access to PRÜFI learning.",
        price: 999,
        currency: "EUR",
        interval: "MONTHLY",
        isActive: true,
      },

      create: {
        name: "PRÜFI Monthly",
        description:
          "Monthly access to PRÜFI learning.",
        price: 999,
        currency: "EUR",
        interval: "MONTHLY",
        isActive: true,
      },
    });

  console.log(
    "✅ Subscription plan:",
    monthlyPlan.name
  );

  // ============================================================
  // DEVELOPMENT USER
  // ============================================================

  const user =
    await prisma.user.upsert({
      where: {
        email: DEV_EMAIL,
      },

      update: {
        passwordHash,
      },

      create: {
        email:
          DEV_EMAIL,

        passwordHash,
      },
    });

  console.log(
    "✅ Development user:",
    user.email
  );

  // ============================================================
  // LEARNER PROFILE
  // ============================================================

  const learner =
    await prisma.learnerProfile.upsert({
      where: {
        userId:
          user.id,
      },

      update: {
        level:
          "B2",

        currentMode:
          "LEARN",

        currentDay:
          1,

        currentCurriculumId:
          null,

        currentExerciseId:
          null,
      },

      create: {
        userId:
          user.id,

        level:
          "B2",

        currentMode:
          "LEARN",

        currentDay:
          1,
      },
    });

  console.log(
    "✅ Learner profile:",
    learner.id
  );

  // ============================================================
  // ACTIVE DEVELOPMENT SUBSCRIPTION
  // ============================================================

  const now =
    new Date();

  const periodEnd =
    new Date(
      now.getTime() +
        365 *
          24 *
          60 *
          60 *
          1000
    );

  const existingSubscription =
    await prisma.subscription.findFirst({
      where: {
        userId:
          user.id,

        planId:
          monthlyPlan.id,
      },
    });

  if (existingSubscription) {
    await prisma.subscription.update({
      where: {
        id:
          existingSubscription.id,
      },

      data: {
        status:
          "ACTIVE",

        currentPeriodStart:
          now,

        currentPeriodEnd:
          periodEnd,

        cancelledAt:
          null,

        provider:
          "development",
      },
    });

    console.log(
      "✅ Development subscription refreshed."
    );
  } else {
    await prisma.subscription.create({
      data: {
        userId:
          user.id,

        planId:
          monthlyPlan.id,

        status:
          "ACTIVE",

        currentPeriodStart:
          now,

        currentPeriodEnd:
          periodEnd,

        provider:
          "development",
      },
    });

    console.log(
      "✅ Development subscription created."
    );
  }

  // ============================================================
  // DEVELOPMENT ACCOUNT SUMMARY
  // ============================================================

  console.log("");
  console.log(
    "========================================"
  );
  console.log(
    "       PRÜFI DEVELOPMENT ACCOUNT"
  );
  console.log(
    "========================================"
  );

  console.log(
    `Email:       ${DEV_EMAIL}`
  );

  console.log(
    `Password:    ${DEV_PASSWORD}`
  );

  console.log(
    "Level:       B2"
  );

  console.log(
    "Mode:        LEARN"
  );

  console.log(
    "Current day: 1"
  );

  console.log(
    "Subscription: ACTIVE"
  );

  console.log(
    `Learner ID:  ${learner.id}`
  );

  console.log(
    "========================================"
  );

  console.log("");
  console.log(
    "🌱 PRÜFI development seed complete."
  );
}

main()
  .catch((error) => {
    console.error(
      "❌ Seed failed:",
      error
    );

    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });