import { prisma } from "../config/prisma.js";

export interface CreatePageSectionInput {
  PageId: string;
  type: string;
  content: unknown;
  position?: number;
  isVisible?: boolean;
}

export interface UpdatePageSectionInput {
  PageId?: string;
  type?: string;
  content?: unknown;
  position?: number;
  isVisible?: boolean;
}

export const getAllSectionsOfPage = async (pageId:string) => {
  try {
    return await prisma.pageSection.findMany({
      orderBy: [{ PageId: "asc" }, { position: "asc" }],
      where:{
        id:pageId
      }
    });
  } catch (e) {
    console.log("Error fetching page sections:", e);
    return null;
  }
};

export const getPageSectionById = async (id: string) => {
  try {
    return await prisma.pageSection.findUnique({
      where: { id },
    });
  } catch (e) {
    console.log("Error fetching page section by id:", e);
    return null;
  }
};

export const getPageSectionByIdAndPageSlug = async (id: string, slug: string) => {
  try {
    return await prisma.pageSection.findFirst({
      where: { id, Page: { slug } },
    });
  } catch (e) {
    console.log("Error fetching page section by id and page slug:", e);
    return null;
  }
};

export const getPageSectionsByPageId = async (pageId: string) => {
  try {
    return await prisma.pageSection.findMany({
      where: { PageId: pageId },
      orderBy: { position: "asc" },
    });
  } catch (e) {
    console.log("Error fetching page sections by page id:", e);
    return null;
  }
};

export const getPageSectionsByPageSlug = async (slug: string) => {
  try {
    return await prisma.pageSection.findMany({
      where: { Page: { slug } },
      orderBy: { position: "asc" },
    });
  } catch (e) {
    console.log("Error fetching page sections by page slug:", e);
    return null;
  }
};

export const createPageSection = async (data: CreatePageSectionInput) => {
  try {
    return await prisma.pageSection.create({
      data: {
        PageId: data.PageId,
        type: data.type,
        content: data.content as any,
        position: data.position ?? 0,
        isVisible: data.isVisible ?? true,
      },
    });
  } catch (e) {
    console.log("Error creating page section:", e);
    return null;
  }
};

export const updatePageSection = async (id: string, data: UpdatePageSectionInput) => {
  try {
    const updateData: {
      PageId?: string;
      type?: string;
      content?: any;
      position?: number;
      isVisible?: boolean;
    } = {};

    if (data.PageId !== undefined) updateData.PageId = data.PageId;
    if (data.type !== undefined) updateData.type = data.type;
    if (data.content !== undefined) updateData.content = data.content as any;
    if (data.position !== undefined) updateData.position = data.position;
    if (data.isVisible !== undefined) updateData.isVisible = data.isVisible;

    return await prisma.pageSection.update({
      where: { id },
      data: updateData,
    });
  } catch (e) {
    console.log("Error updating page section:", e);
    return null;
  }
};

export const deletePageSection = async (id: string) => {
  try {
    return await prisma.pageSection.delete({
      where: { id },
    });
  } catch (e) {
    console.log("Error deleting page section:", e);
    return null;
  }
};
