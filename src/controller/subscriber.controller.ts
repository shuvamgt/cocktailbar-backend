import type { Request, Response } from "express";
import { addSubscriber, deleteSubscriberById, getAllSubscribers } from "../services/subscriber.service.js";

export const createSubscriber = async (req: Request, res: Response) => {
  const email = (req.body?.email ?? req.body?.emailId) as string | undefined;
  const secondaryEmail = (req.body?.secondaryEmail) as string | undefined
  if (secondaryEmail !== undefined ){
    return res.status(200).json({message:"Your Email has been saved"})
  }
  if (!email || typeof email !== "string") {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    const subscriber = await addSubscriber(email);

    if (!subscriber) {
      return res.status(500).json({ message: "Couldn't add subscriber" });
    }

    return res.status(201).json({
      message: "Subscriber added successfully",
      data: { id: subscriber.id, email: subscriber.email },
    });
  } catch(e) {
     console.log("Error At Controller: ", e);
    return res.status(500).json({ message: "Couldn't add subscriber" });
  }
};

export const fetchSubscribers = async (_req: Request, res: Response) => {
  try {
    const subscribers = await getAllSubscribers();

    if (!subscribers) {
      return res.status(500).json({ message: "Couldn't fetch subscribers" });
    }

    return res.json({ data: subscribers });
  } catch(e) {
     console.log("Error At Controller: ", e);
    return res.status(500).json({ message: "Couldn't fetch subscribers" });
  }
};

export const deleteSubscriber = async (req: Request, res: Response) => {
  let id:string = Array.isArray(req.params.id)?"":req.params.id;

  if(id.length ===0 ) return res.status(400).json({message:"Couldn't find what to delete"});
  try {
    const deleted = await deleteSubscriberById(id);

    if (!deleted) {
      return res.status(404).json({ message: "Subscriber not found or could not be deleted" });
    }

    return res.json({
      message: "Subscriber deleted successfully",
      data: { id: deleted.id, email: deleted.email },
    });
  } catch(e) {
    console.log("Error At Controller: ", e);
    return res.status(500).json({ message: "Couldn't delete subscriber" });
  }
};
