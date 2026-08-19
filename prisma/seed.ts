/* import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient();

async function main() {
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

  console.log("Created plan:", monthlyPlan);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); */