import type { Request, Response } from "express";
import {
  addOpeningHour,
  deleteOpeningHourById,
  getAllOpeningHours,
  getOpeningHourById,
  updateOpeningHourById,
} from "../services/openingHour.service.js";
import type { UpdateOpeningHourInput } from "../types/openingHour.js";

const clean = (value: unknown): string | null => {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

export const addOpeningHourHandler = async (req: Request, res: Response) => {
  try {
    const from = clean(req.body?.from);
    const to = clean(req.body?.to);
    const openingTime = clean(req.body?.openingTime);
    const closingTime = clean(req.body?.closingTime);
    const isClosed = typeof req.body?.isClosed === "boolean" ? req.body.isClosed : false;

    if (!from || !openingTime || !closingTime) {
      return res.status(400).json({
        message: "from, openingTime and closingTime are required",
      });
    }

    const openingHour = await addOpeningHour({
      from,
      to,
      openingTime,
      closingTime,
      isClosed,
    });

    if (!openingHour) {
      return res.status(500).json({ message: "Failed to add opening hour" });
    }

    return res.status(201).json({
      message: "Opening hour added",
      data: openingHour,
    });
  } catch (e) {
    console.log("Error At Controller: ", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const fetchOpeningHours = async (_req: Request, res: Response) => {
  try {
    const openingHours = await getAllOpeningHours();

    if (!openingHours) {
      return res.status(500).json({ message: "Failed to fetch opening hours" });
    }

    return res.json({
      data: openingHours,
    });
  } catch (e) {
    console.log("Error At Controller: ", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};



export const updateOpeningHour = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || !id) {
      return res.status(400).json({ message: "Opening hour id is required" });
    }

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "No update data provided" });
    }

    const { from, to, openingTime, closingTime, isClosed } = req.body;
    const data: UpdateOpeningHourInput = {};

    if (from !== undefined) {
      const value = clean(from);
      if (!value) {
        return res.status(400).json({ message: "from cannot be empty" });
      }
      data.from = value;
    }
    if (to !== undefined) data.to = clean(to);
    if (openingTime !== undefined) {
      const value = clean(openingTime);
      if (!value) {
        return res.status(400).json({ message: "openingTime cannot be empty" });
      }
      data.openingTime = value;
    }
    if (closingTime !== undefined) {
      const value = clean(closingTime);
      if (!value) {
        return res.status(400).json({ message: "closingTime cannot be empty" });
      }
      data.closingTime = value;
    }
    if (isClosed !== undefined) data.isClosed = Boolean(isClosed);

    const updatedOpeningHour = await updateOpeningHourById(id, data);

    if (!updatedOpeningHour) {
      return res.status(404).json({ message: "Opening hour not found or could not be updated" });
    }

    return res.json({
      message: "Opening hour updated",
      data: updatedOpeningHour,
    });
  } catch (e) {
    console.log("Error At Controller: ", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const removeOpeningHour = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || !id) {
      return res.status(400).json({ message: "Opening hour id is required" });
    }

    const openingHour = await deleteOpeningHourById(id);

    if (!openingHour) {
      return res.status(404).json({ message: "Opening hour not found" });
    }

    return res.status(200).json({
      message: "Opening hour removed",
      data: openingHour,
    });
  } catch (e) {
    console.log("Error At Controller: ", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};
