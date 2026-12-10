import type { Request, Response } from "express";
import { addSubscriber, deleteSubscriberByEmail } from "../services/subscriber.service.js";

export const createSubscriber = async (req: Request, res: Response) => {
  const email = (req.body?.email ?? req.body?.emailId) as string | undefined;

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
  } catch {
    return res.status(500).json({ message: "Couldn't add subscriber" });
  }
};

export const deleteSubscriber = async (req: Request, res: Response) => {
  const email = (req.body?.email ?? req.body?.emailId ?? req.params?.email) as
    | string
    | undefined;

  if (!email || typeof email !== "string") {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    const deleted = await deleteSubscriberByEmail(email);

    if (!deleted) {
      return res.status(404).json({ message: "Subscriber not found or could not be deleted" });
    }

    return res.json({
      message: "Subscriber deleted successfully",
      data: { id: deleted.id, email: deleted.email },
    });
  } catch {
    return res.status(500).json({ message: "Couldn't delete subscriber" });
  }
};
