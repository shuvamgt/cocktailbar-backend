import type { Request, Response } from "express";
import { generateSlug } from "../utils/slugGenerator.js";
import {
  createPage,
  deletePage,
  getAllPages,
  getPageById,
  getPageBySlug,
  updatePage,
} from "../services/page.service.js";

export const fetchPages = async (req: Request, res: Response) => {
  try {
    const pages = await getAllPages();

    if (!pages) {
      return res.status(500).json({ message: "Failed to fetch pages" });
    }

    return res.json({
      data: pages,
    });
  } catch (e) {
    console.log("Error At Controller:", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const fetchPageById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || !id) {
      return res.status(400).json({ message: "Page id is required" });
    }

    const page = await getPageById(id);

    if (!page) {
      return res.status(404).json({ message: "Page not found" });
    }

    return res.json({
      data: page,
    });
  } catch (e) {
    console.log("Error At Controller:", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const fetchPageBySlug = async (req: Request, res: Response) => {
  try {
    const slug = req.params.slug;

    if (typeof slug !== "string" || !slug) {
      return res.status(400).json({ message: "Page slug is required" });
    }

    const page = await getPageBySlug(slug);

    if (!page) {
      return res.status(404).json({ message: "Page not found" });
    }

    return res.json({
      data: page,
    });
  } catch (e) {
    console.log("Error At Controller:", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const addPage = async (req: Request, res: Response) => {
  try {
    const { name, isPublished, sections } = req.body;

    if (!name || typeof name !== "string") {
      return res.status(400).json({ message: "name is required" });
    }

    const slug = generateSlug(name);

    const page = await createPage({
      name,
      slug: slug,
      isPublished: typeof isPublished === "boolean" ? isPublished : false,
      sections: Array.isArray(sections) ? sections : undefined,
    });

    if (!page) {
      return res.status(500).json({ message: "Failed to create page" });
    }

    return res.status(201).json({
      message: "Page created",
      data: page,
    });
  } catch (e) {
    console.log("Error At Controller:", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const editPage = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || !id) {
      return res.status(400).json({ message: "Page id is required" });
    }

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "No update data provided" });
    }

    const { name, slug, isPublished, sections } = req.body;
    const data: {
      name?: string;
      slug?: string;
      isPublished?: boolean;
      sections?: { type: string; content: unknown; position?: number; isVisible?: boolean }[];
    } = {};

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({ message: "name must be a non-empty string" });
      }
      data.name = name;
      // Keep slug in sync when name changes, unless an explicit slug is provided.
      if (slug === undefined) {
        data.slug = generateSlug(name);
      }
    }

    if (slug !== undefined) {
      if (typeof slug !== "string" || !slug.trim()) {
        return res.status(400).json({ message: "slug must be a non-empty string" });
      }
      data.slug = generateSlug(slug);
    }

    if (isPublished !== undefined) {
      if (typeof isPublished !== "boolean") {
        return res.status(400).json({ message: "isPublished must be a boolean" });
      }
      data.isPublished = isPublished;
    }

    if (sections !== undefined) {
      if (!Array.isArray(sections)) {
        return res.status(400).json({ message: "sections must be an array" });
      }
      data.sections = sections;
    }

    const page = await updatePage(id, data);

    if (!page) {
      return res.status(404).json({ message: "Page not found or could not be updated" });
    }

    return res.json({
      message: "Page updated",
      data: page,
    });
  } catch (e) {
    console.log("Error At Controller:", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const removePage = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || !id) {
      return res.status(400).json({ message: "Page id is required" });
    }

    const page = await deletePage(id);

    if (!page) {
      return res.status(404).json({ message: "Page not found or could not be deleted" });
    }

    return res.json({
      message: "Page deleted",
      data: page,
    });
  } catch (e) {
    console.log("Error At Controller:", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};
