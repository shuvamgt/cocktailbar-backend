import type { Request, Response } from "express";
import { getPageBySlug } from "../services/page.service.js";
import {
  createPageSection,
  deletePageSection,
  getAllSectionsOfPage,
  getPageSectionById,
  getPageSectionByIdAndPageSlug,
  getPageSectionsByPageId,
  getPageSectionsByPageSlug,
  updatePageSection,
} from "../services/pageSection.service.js";

// export const fetchPageSections = async (req: Request, res: Response) => {
//   try {
//     let pageId=req.params.id;
//     let sections;
//     if(typeof pageId === 'string'){
      
//       sections = await getAllSectionsOfPage(pageId);
//     }

//     if (!sections) {
//       return res.status(500).json({ message: "Failed to fetch page sections" });
//     }

//     return res.json({
//       data: sections,
//     });
//   } catch (e) {
//     console.log("Error At Controller:", e);
//     return res.status(500).json({ message: "Something went wrong" });
//   }
// };

export const fetchPageSectionById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || !id) {
      return res.status(400).json({ message: "Page section id is required" });
    }

    const section = await getPageSectionById(id);

    if (!section) {
      return res.status(404).json({ message: "Page section not found" });
    }

    return res.json({
      data: section,
    });
  } catch (e) {
    console.log("Error At Controller:", e);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const fetchPageSectionsByPage = async (req: Request, res: Response) => {
  try {
    const pageId = req.params.pageId;

    if (typeof pageId !== "string" || !pageId) {
      return res.status(400).json({ message: "Page id is required" });
    }

    const sections = await getPageSectionsByPageId(pageId);

    if (!sections) {
      return res.status(500).json({ message: "Failed to fetch page sections" });
    }

    return res.json({
      data: sections,
    });
  } catch (e) {
    console.log("Error At Controller:", e);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const fetchPageSectionsByPageSlug = async (req: Request, res: Response) => {
  try {
    const slug = req.params.slug;

    if (typeof slug !== "string" || !slug) {
      return res.status(400).json({ message: "Page slug is required" });
    }

    const sections = await getPageSectionsByPageSlug(slug);

    if (!sections) {
      return res.status(500).json({ message: "Failed to fetch page sections" });
    }

    return res.json({
      data: sections,
    });
  } catch (e) {
    console.log("Error At Controller:", e);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const addPageSection = async (req: Request, res: Response) => {
  console.log("Working")
  try {
    const slug = req.params.slug;
    let { type, content, position, isVisible } = req.body;

    if (typeof slug !== "string" || !slug.trim()) {
      return res.status(400).json({ message: "Page slug is required" });
    }

    const page = await getPageBySlug(slug);
    if (!page) {
      return res.status(404).json({ message: "Page not found" });
    }

    if (typeof type !== "string" || !type.trim()) {
      return res.status(400).json({ message: "type is required" });
    }

    if (content === undefined) {
      content = {}
    }

    if (position !== undefined && typeof position !== "number") {
      return res.status(400).json({ message: "position must be a number" });
    }

    if (isVisible !== undefined && typeof isVisible !== "boolean") {
      return res.status(400).json({ message: "isVisible must be a boolean" });
    }

    const section = await createPageSection({
      PageId: page.id,
      type,
      content,
      position,
      isVisible,
    });

    if (!section) {
      return res.status(500).json({ message: "Failed to create page section" });
    }

    return res.status(201).json({
      message: "Page section created",
      data: section,
    });
  } catch (e) {
    console.log("Error At Controller:", e);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const editPageSection = async (req: Request, res: Response) => {
  try {
    const slug = req.params.slug;
    const id = req.params.id;

    if (typeof slug !== "string" || !slug) {
      return res.status(400).json({ message: "Page slug is required" });
    }

    if (typeof id !== "string" || !id) {
      return res.status(400).json({ message: "Page section id is required" });
    }

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "No update data provided" });
    }

    const existingSection = await getPageSectionByIdAndPageSlug(id, slug);
    if (!existingSection) {
      return res.status(404).json({ message: "Page section not found for this page" });
    }

    const { PageId, type, content, position, isVisible } = req.body;
    const data: {
      PageId?: string;
      type?: string;
      content?: unknown;
      position?: number;
      isVisible?: boolean;
    } = {};

    if (PageId !== undefined) {
      if (typeof PageId !== "string" || !PageId.trim()) {
        return res.status(400).json({ message: "PageId must be a non-empty string" });
      }
      data.PageId = PageId;
    }

    if (type !== undefined) {
      if (typeof type !== "string" || !type.trim()) {
        return res.status(400).json({ message: "type must be a non-empty string" });
      }
      data.type = type;
    }

    if (content !== undefined) {
      data.content = content;
    }

    if (position !== undefined) {
      if (typeof position !== "number") {
        return res.status(400).json({ message: "position must be a number" });
      }
      data.position = position;
    }

    if (isVisible !== undefined) {
      if (typeof isVisible !== "boolean") {
        return res.status(400).json({ message: "isVisible must be a boolean" });
      }
      data.isVisible = isVisible;
    }

    const section = await updatePageSection(id, data);

    if (!section) {
      return res.status(404).json({ message: "Page section not found or could not be updated" });
    }

    return res.json({
      message: "Page section updated",
      data: section,
    });
  } catch (e) {
    console.log("Error At Controller:", e);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const removePageSection = async (req: Request, res: Response) => {
  try {
    const slug = req.params.slug;
    const id = req.params.id;

    if (typeof slug !== "string" || !slug) {
      return res.status(400).json({ message: "Page slug is required" });
    }

    if (typeof id !== "string" || !id) {
      return res.status(400).json({ message: "Page section id is required" });
    }

    const existingSection = await getPageSectionByIdAndPageSlug(id, slug);
    if (!existingSection) {
      return res.status(404).json({ message: "Page section not found for this page" });
    }

    const section = await deletePageSection(id);

    if (!section) {
      return res.status(404).json({ message: "Page section not found or could not be deleted" });
    }

    return res.json({
      message: "Page section deleted",
      data: section,
    });
  } catch (e) {
    console.log("Error At Controller:", e);
    return res.status(500).json({ message: "Something went wrong" });
  }
};
