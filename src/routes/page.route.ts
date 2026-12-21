import { Router } from "express";
import { authenticate } from "../middleware/authenticate.js";
import {
  addPage,
  editPage,
  fetchPageById,
  fetchPageBySlug,
  fetchPages,
  removePage,
} from "../controller/page.controller.js";

const pageRouter = Router();

pageRouter.get("/fetch", fetchPages);
pageRouter.get("/fetch/:id", fetchPageById);
pageRouter.get("/slug/:slug", fetchPageBySlug);
pageRouter.post("/add", authenticate, addPage);
pageRouter.put("/update/:id", authenticate, editPage);
pageRouter.delete("/remove/:id", authenticate, removePage);

export default pageRouter;
