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

export const getAllSubscribers = async () => {
  try {
    return await prisma.subscriber.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch(e) {
    console.log(e)
    return null;
  }
};

export const deleteSubscriberById = async (id: string) => {
  try {
    return await prisma.subscriber.delete({
      where: { id },
    });
  } catch(e) {
    console.log(e)
    return null;
  }
};
