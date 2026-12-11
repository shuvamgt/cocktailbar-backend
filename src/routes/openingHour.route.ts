import { Router } from "express";
import {
  addOpeningHourHandler,
  fetchOpeningHours,
  removeOpeningHour,
  updateOpeningHour,
} from "../controller/openingHour.controller.js";
import { authenticate } from "../middleware/authenticate.js";

const openingHourRouter = Router();

openingHourRouter.get("/fetch", fetchOpeningHours);
openingHourRouter.post("/add", authenticate, addOpeningHourHandler);
openingHourRouter.put("/update/:id", authenticate, updateOpeningHour);
openingHourRouter.delete("/remove/:id", authenticate, removeOpeningHour);

export default openingHourRouter;
