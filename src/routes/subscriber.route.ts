import { Router } from "express";
import { createSubscriber, deleteSubscriber, fetchSubscribers } from "../controller/subscriber.controller.js";
import { authenticate } from "../middleware/authenticate.js";

const subscriberRouter = Router();

subscriberRouter.get("/fetch", fetchSubscribers);
subscriberRouter.post("/add",authenticate ,createSubscriber);
subscriberRouter.delete("/remove/:id",
    authenticate , deleteSubscriber);

export default subscriberRouter;
