import type { Request, Response } from "express";
import { addAnEvent, deleteById, getAllEvents, getEventById, updateAnEvent } from "../services/event.service.js";
import { generateSlug } from "../utils/slugGenerator.js";

export const addEvent = async (req: Request, res: Response) => {

  try {
    const { title, description, image, startDate, endDate, location, isPublished, isCancelled,time } = req.body;

    if (!title || !startDate) {
      return res.status(400).json({
        message: "title and startDate are required",
      });
    }

    const slug = generateSlug(title);

    const event = await addAnEvent({
      title,
      slug,
      time,
      description: description ?? null,
      image: image ?? null,
      startDate: new Date(startDate),
      endDate: endDate ? new Date(endDate) : null,
      location: location ?? null,
      isPublished: typeof isPublished === "boolean" ? isPublished : false,
      isCancelled: typeof isCancelled === "boolean" ? isCancelled : false,
    });

    if (!event) {
      return res.status(500).json({ message: "Failed to add event" });
    }

    return res.status(201).json({
      message: "Event added",
      data: event,
    });
  } catch (e){
    console.log("Error At Controller: ", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const fetchEvents = async (req: Request, res: Response) => {
  try {
    const events = await getAllEvents();

    if (!events) {
      return res.status(500).json({ message: "Failed to fetch events" });
    }

    return res.json({
      data: events,
    });
  } catch(e) {
    console.log("Error At Controller: ", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const fetchEventById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || !id) {
      return res.status(400).json({ message: "Event id is required" });
    }

    const event = await getEventById(id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    return res.json({
      data: event,
    });
  } catch(e) {
    console.log("Error At Controller: ", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const updateEvent = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || !id) {
      return res.status(400).json({ message: "Event id is required" });
    }

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "No update data provided" });
    }

    const { title, description, image, startDate, endDate, location, isPublished, isCancelled,time } = req.body;
    const data: import("../types/event.js").UpdateEventInput = {};

    if (title !== undefined) {
      data.title = title;
      data.slug = generateSlug(title);
    }
    if (description !== undefined) data.description = description;
    if (image !== undefined) data.image = image;
    if (startDate !== undefined) data.startDate = new Date(startDate);
    if (endDate !== undefined) data.endDate = endDate ? new Date(endDate) : null;
    if (time !== undefined) data.time = time ? time :null
    if (location !== undefined) data.location = location;
    if (isPublished !== undefined) data.isPublished = isPublished;
    if (isCancelled !== undefined) data.isCancelled = isCancelled;

    const updatedEvent = await updateAnEvent(id, data);

    if (!updatedEvent) {
      return res.status(404).json({ message: "Event not found or could not be updated" });
    }

    return res.json({
      message: "Event updated",
      data: updatedEvent,
    });
  } catch (e) {
    console.log("Error At Controller: ", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const deleteEventById = async (req: Request, res:Response)=>{
  try{

    let eventId:string ='';
    if (typeof req.params.id === 'string'){
      eventId = req.params.id;
  
    }
    const event = await deleteById(eventId);
    return res.status(200).json({
      data:event
    });
  }catch(e){
    console.log("Error At Controller: ", e);
    return res.status(500).json({
      message:"Something went Wrong"
    });
  }
}