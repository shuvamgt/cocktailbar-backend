import { Router } from "express";
import { addEvent, fetchEvents, fetchEventById, deleteEventById, updateEvent } from "../controller/event.controller.js";
import { authenticate } from "../middleware/authenticate.js";

const eventRouter = Router();

eventRouter.get("/fetch", fetchEvents);
eventRouter.get("/fetch/:id", fetchEventById);
eventRouter.post("/add", authenticate, addEvent);
eventRouter.put("/update/:id", authenticate, updateEvent);
eventRouter.delete("/remove/:id", authenticate, deleteEventById);

export default eventRouter;
