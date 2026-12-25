import { Router } from "express";
import { fetchBarInfo, updateBarInfo } from "../controller/barinfo.controller.js";
import { authenticate } from "../middleware/authenticate.js";

const barInfoRouter = Router();

barInfoRouter.get("/fetch", fetchBarInfo);
barInfoRouter.put("/update", authenticate, updateBarInfo);
 
export default barInfoRouter;
