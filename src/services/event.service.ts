import { prisma } from "../config/prisma.js";
import type { CreateEventInput, UpdateEventInput } from "../types/event.js";

export const addAnEvent = async (data: CreateEventInput) => {
  try {
    return await prisma.event.create({
      data,
    });
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const getAllEvents = async () => {
  try {
    return await prisma.event.findMany({
      orderBy: { startDate: "desc" },
    });
  } catch {
    return null;
  }
};

export const getEventById = async (id: string) => {
  try {
    return await prisma.event.findUnique({
      where: { id },
    });
  } catch {
    return null;
  }
};

export const updateAnEvent = async (id: string, data: UpdateEventInput) => {
  try {
    return await prisma.event.update({
      where: { id },
      data,
    });
  } catch (e) {
    console.log(e);
    return null;
  }
};


export const deleteById = async(id:string )=>{
  try{
    return await prisma.event.delete({
      where:{id},
    });
  }catch{
    return null;
  }
}