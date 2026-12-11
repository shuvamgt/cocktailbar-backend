import { prisma } from "../config/prisma.js";
import type { CreateOpeningHourInput, UpdateOpeningHourInput } from "../types/openingHour.js";

export const addOpeningHour = async (data: CreateOpeningHourInput) => {
  try {
    return await prisma.openingHour.create({
      data,
    });
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const getAllOpeningHours = async () => {
  try {
    return await prisma.openingHour.findMany({
      orderBy: { from: "asc" },
    });
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const getOpeningHourById = async (id: string) => {
  try {
    return await prisma.openingHour.findUnique({
      where: { id },
    });
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const updateOpeningHourById = async (id: string, data: UpdateOpeningHourInput) => {
  try {
    return await prisma.openingHour.update({
      where: { id },
      data,
    });
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const deleteOpeningHourById = async (id: string) => {
  try {
    return await prisma.openingHour.delete({
      where: { id },
    });
  } catch (e) {
    console.log(e);
    return null;
  }
};
