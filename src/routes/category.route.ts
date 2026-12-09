import { Router } from "express";
import {fetchCategory, addCategory ,updateCategory, deleteCategory} from "../controller/category.controller.js";

import { authenticate } from "../middleware/authenticate.js";
const categoryRouter = Router();
categoryRouter.get("/fetch", fetchCategory);
categoryRouter.post("/add",authenticate, addCategory );
categoryRouter.put("/update/:id",authenticate,updateCategory );
categoryRouter.delete("/delete/:id",authenticate,deleteCategory);
export default categoryRouter;