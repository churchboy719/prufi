import { prisma } from "../db/prisma";

export async function getActiveSubscription(userId: string) {
  const now = new Date();

  const subscription = await prisma.subscription.findFirst({
    where: {
      userId,

      status: {
        in: ["ACTIVE", "TRIALING"],
      },

      currentPeriodEnd: {
        gt: now,
      },
    },

    include: {
      plan: true,
    },

    orderBy: {
      currentPeriodEnd: "desc",
    },
  });

  return subscription;
}

export async function isSubscriptionActive(
  userId: string
): Promise<boolean> {
  const subscription =
    await getActiveSubscription(userId);

  return subscription !== null;
}

export async function canAccessLearning(
  userId: string
): Promise<boolean> {
  return isSubscriptionActive(userId);
}

export async function getSubscriptionStatus(
  userId: string
) {
  const subscription =
    await getActiveSubscription(userId);

  if (!subscription) {
    return {
      active: false,
      subscription: null,
    };
  }

  return {
    active: true,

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
  };
}