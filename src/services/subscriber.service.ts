import { prisma } from "../config/prisma.js";

export const addSubscriber = async (email: string) => {
  try {
    return await prisma.subscriber.upsert({
      where: { email },
      update: {
        isSubscribed: true,
        unsubscribedAt: null,
      },
      create: {
        email,
      },
    });
  } catch {
    return null;
  }
};

export const deleteSubscriberByEmail = async (email: string) => {
  try {
    return await prisma.subscriber.delete({
      where: { email },
    });
  } catch {
    return null;
  }
};
