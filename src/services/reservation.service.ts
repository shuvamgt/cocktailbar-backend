import { prisma } from "../config/prisma.js";
import type { CreateReservationInput, UpdateReservationInput } from "../types/reservation.js";

export const addReservation = async (data: CreateReservationInput) => {
  try {
    return await prisma.reservation.create({ data });
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const getAllReservations = async () => {
  try {
    return await prisma.reservation.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const getReservationById = async (id: string) => {
  try {
    return await prisma.reservation.findUnique({
      where: { id },
    });
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const updateReservation = async (id: string, data: UpdateReservationInput) => {
  try {
    return await prisma.reservation.update({
      where: { id },
      data,
    });
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const deleteReservationById = async (id: string) => {
  try {
    return await prisma.reservation.delete({
      where: { id },
    });
  } catch (e) {
    console.log(e);
    return null;
  }
};
