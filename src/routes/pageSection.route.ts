import { Router } from "express";
import { authenticate } from "../middleware/authenticate.js";
import {
  addPageSection,
  editPageSection,
  fetchPageSectionById,
  // fetchPageSections,
  fetchPageSectionsByPage,
  fetchPageSectionsByPageSlug,
  removePageSection,
} from "../controller/pageSection.controller.js";

const pageSectionRouter = Router();

// pageSectionRouter.get("/fetch", fetchPageSections);
pageSectionRouter.get("/fetch/:id", fetchPageSectionById);
pageSectionRouter.get("/page/:pageId", fetchPageSectionsByPage);
pageSectionRouter.get("/slug/:slug", fetchPageSectionsByPageSlug);
pageSectionRouter.post("/add/:slug", authenticate, addPageSection);
pageSectionRouter.put("/update/:slug/:id", authenticate, editPageSection);
pageSectionRouter.delete("/remove/:slug/:id", authenticate, removePageSection);

export default pageSectionRouter;
