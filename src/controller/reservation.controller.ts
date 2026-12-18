import type { Request, Response } from "express";
import {
  addReservation,
  deleteReservationById,
  getAllReservations,
  getReservationById,
  updateReservation,
} from "../services/reservation.service.js";
import type {
  CreateReservationInput,
  UpdateReservationInput,
  ReservationStatus,
} from "../types/reservation.js";

const VALID_STATUSES: ReservationStatus[] = ["PENDING", "CONFIRMED", "REJECTED", "CANCELLED", "COMPLETED"];

export const createReservation = async (req: Request, res: Response) => {
  try {
    const { name, phone, guests, date, message, status } = req.body;

    if (!name || !phone || guests === undefined || !date) {
      return res.status(400).json({
        message: "name, phone, guests, and date are required",
      });
    }

    const parsedGuests = Number(guests);
    if (!Number.isInteger(parsedGuests) || parsedGuests < 1) {
      return res.status(400).json({ message: "guests must be a positive integer" });
    }

    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({ message: "date must be a valid date" });
    }
    if (status !== undefined && !VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        message: `status must be one of: ${VALID_STATUSES.join(", ")}`,
      });
    }

    const data: CreateReservationInput = {
      name,
      phone,
      guests: parsedGuests,
      date: parsedDate,
      message: message ?? null,
      ...(status !== undefined ? { status } : {}),
    };

    const reservation = await addReservation(data);

    if (!reservation) {
      return res.status(500).json({ message: "Failed to create reservation" });
    }

    return res.status(201).json({
      message: "Reservation created",
      data: reservation,
    });
  } catch (e) {
    console.log("Error At Controller: ", e);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const fetchReservations = async (_req: Request, res: Response) => {
  try {
    const reservations = await getAllReservations();

    if (!reservations) {
      return res.status(500).json({ message: "Failed to fetch reservations" });
    }

    return res.json({ data: reservations });
  } catch (e) {
    console.log("Error At Controller: ", e);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const fetchReservationById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || !id) {
      return res.status(400).json({ message: "Reservation id is required" });
    }

    const reservation = await getReservationById(id);

    if (!reservation) {
      return res.status(404).json({ message: "Reservation not found" });
    }

    return res.json({ data: reservation });
  } catch (e) {
    console.log("Error At Controller: ", e);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const updateReservationById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
      console.log(req.body);
    if (typeof id !== "string" || !id) {
      return res.status(400).json({ message: "Reservation id is required" });
    }

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "No update data provided" });
    }

    const { name, phone, guests, date, message, status } = req.body;
    const data: UpdateReservationInput = {};

    if (name !== undefined) data.name = name;
    if (phone !== undefined) data.phone = phone;
    if (guests !== undefined) {
      const parsedGuests = Number(guests);
      if (!Number.isInteger(parsedGuests) || parsedGuests < 1) {
        return res.status(400).json({ message: "guests must be a positive integer" });
      }
      data.guests = parsedGuests;
    }
    if (date !== undefined) {
      const parsedDate = new Date(date);
      if (Number.isNaN(parsedDate.getTime())) {
        return res.status(400).json({ message: "date must be a valid date" });
      }
      data.date = parsedDate;
    }
    if (message !== undefined) data.message = message ?? null;
    if (status !== undefined) {
      if (!VALID_STATUSES.includes(status.toUpperCase())) {
        return res.status(400).json({
          message: `status must be one of: ${VALID_STATUSES.join(", ")}`,
        });
      }
      data.status = status.toUpperCase();
    }

    const updated = await updateReservation(id, data);

    if (!updated) {
      return res.status(404).json({ message: "Reservation not found or could not be updated" });
    }

    return res.json({
      message: "Reservation updated",
      data: updated,
    });
  } catch (e) {
    console.log("Error At Controller: ", e);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const removeReservation = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || !id) {
      return res.status(400).json({ message: "Reservation id is required" });
    }

    const deleted = await deleteReservationById(id);

    if (!deleted) {
      return res.status(404).json({ message: "Reservation not found or could not be deleted" });
    }

    return res.json({
      message: "Reservation deleted",
      data: deleted,
    });
  } catch (e) {
    console.log("Error At Controller: ", e);
    return res.status(500).json({ message: "Something went wrong" });
  }
};
