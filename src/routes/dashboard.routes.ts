import { Router } from "express";
import { getDashboardStats } from "../controller/dashboard.controller.js";
import { authenticate } from "../middleware/authenticate.js";

const dashboardRouter = Router();

dashboardRouter.get("/stats", authenticate, getDashboardStats);

export default dashboardRouter;
