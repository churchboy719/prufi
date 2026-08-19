import { prisma } from "../db/prisma";

export async function getSubscriptionForUser(
  userId: string
) {
  return prisma.subscription.findFirst({
    where: {
      userId,
    },
    include: {
      plan: true,
      events: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function createSubscription({
  userId,
  planId,
  currentPeriodStart,
  currentPeriodEnd,
  provider,
  providerCustomerId,
  providerSubscriptionId,
}: {
  userId: string;
  planId: string;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  provider?: string;
  providerCustomerId?: string;
  providerSubscriptionId?: string;
}) {
  const subscription = await prisma.subscription.create({
    data: {
      userId,
      planId,

      status: "ACTIVE",

      currentPeriodStart,
      currentPeriodEnd,

      provider,
      providerCustomerId,
      providerSubscriptionId,

      events: {
        create: {
          type: "CREATED",
          metadata: {
            source: "application",
          },
        },
      },
    },

    include: {
      plan: true,
    },
  });

  return subscription;
}

export async function renewSubscription(
  subscriptionId: string,
  currentPeriodStart: Date,
  currentPeriodEnd: Date
) {
  const subscription =
    await prisma.subscription.update({
      where: {
        id: subscriptionId,
      },

      data: {
        status: "ACTIVE",

        currentPeriodStart,
        currentPeriodEnd,

        events: {
          create: {
            type: "RENEWED",
            metadata: {
              source: "application",
            },
          },
        },
      },

      include: {
        plan: true,
      },
    });

  return subscription;
}

export async function markSubscriptionPastDue(
  subscriptionId: string
) {
  return prisma.subscription.update({
    where: {
      id: subscriptionId,
    },

    data: {
      status: "PAST_DUE",

      events: {
        create: {
          type: "PAYMENT_FAILED",
          metadata: {
            source: "application",
          },
        },
      },
    },

    include: {
      plan: true,
    },
  });
}

export async function cancelSubscription(
  subscriptionId: string
) {
  return prisma.subscription.update({
    where: {
      id: subscriptionId,
    },

    data: {
      status: "CANCELLED",
      cancelledAt: new Date(),

      events: {
        create: {
          type: "CANCELLED",
          metadata: {
            source: "application",
          },
        },
      },
    },

    include: {
      plan: true,
    },
  });
}

export async function expireSubscription(
  subscriptionId: string
) {
  return prisma.subscription.update({
    where: {
      id: subscriptionId,
    },

    data: {
      status: "EXPIRED",

      events: {
        create: {
          type: "EXPIRED",
          metadata: {
            source: "application",
          },
        },
      },
    },

    include: {
      plan: true,
    },
  });
}