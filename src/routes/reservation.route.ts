import { Router } from "express";
import {
  createReservation,
  fetchReservations,
  fetchReservationById,
  updateReservationById,
  removeReservation,
} from "../controller/reservation.controller.js";
import { authenticate } from "../middleware/authenticate.js";
const reservationRouter = Router();
reservationRouter.post("/add", createReservation);
reservationRouter.get("/fetch", authenticate, fetchReservations);
reservationRouter.get("/fetch/:id", authenticate, fetchReservationById);
reservationRouter.put("/update/:id", authenticate, updateReservationById);
reservationRouter.delete("/remove/:id", authenticate, removeReservation);
export default reservationRouter;
