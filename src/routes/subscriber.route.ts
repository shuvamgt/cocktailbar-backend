import { Router } from "express";
import { createSubscriber, deleteSubscriber } from "../controller/subscriber.controller.js";

const subscriberRouter = Router();

subscriberRouter.post("/add", createSubscriber);
subscriberRouter.delete("/delete", deleteSubscriber);

export default subscriberRouter;
