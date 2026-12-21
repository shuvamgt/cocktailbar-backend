import { prisma } from "../config/prisma.js";

export interface CreatePageInput {
  name: string;
  slug: string;
  isPublished?: boolean;
  sections?: {
    type: string;
    content: unknown;
    position?: number;
    isVisible?: boolean;
  }[];
}

export interface UpdatePageInput {
  name?: string;
  slug?: string;
  isPublished?: boolean;
  sections?: {
    type: string;
    content: unknown;
    position?: number;
    isVisible?: boolean;
  }[];
}

export const getAllPages = async () => {
  try {
    return await prisma.page.findMany({
      include: {
        sections: {
          orderBy: { position: "asc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  } catch (e) {
    console.log("Error fetching pages:", e);
    return null;
  }
};

export const getPageById = async (id: string) => {
  try {
    return await prisma.page.findUnique({
      where: { id },
      include: {
        sections: {
          orderBy: { position: "asc" },
        },
      },
    });
  } catch (e) {
    console.log("Error fetching page by id:", e);
    return null;
  }
};

export const getPageBySlug = async (slug: string) => {
  try {
    return await prisma.page.findUnique({
      where: { slug },
      include: {
        sections: {
          orderBy: { position: "asc" },
        },
      },
    });
  } catch (e) {
    console.log("Error fetching page by slug:", e);
    return null;
  }
};

export const createPage = async (data: CreatePageInput) => {
  try {
    const { sections, ...pageData } = data;
    return await prisma.page.create({
      data: {
        ...pageData,
        sections: sections
          ? {
              create: sections.map((section, index) => ({
                type: section.type,
                content: section.content as any,
                position: section.position ?? index,
                isVisible: section.isVisible ?? true,
              })),
            }
          : undefined,
      },
      include: {
        sections: {
          orderBy: { position: "asc" },
        },
      },
    });
  } catch (e) {
    console.log("Error creating page:", e);
    return null;
  }
};

export const updatePage = async (id: string, data: UpdatePageInput) => {
  try {
    const { sections, ...pageData } = data;

    // If sections are provided, replace them to keep positions/order in sync.
    if (sections) {
      return await prisma.$transaction(async (tx) => {
        await tx.pageSection.deleteMany({ where: { PageId: id } });
        return tx.page.update({
          where: { id },
          data: {
            ...pageData,
            sections: {
              create: sections.map((section, index) => ({
                type: section.type,
                content: section.content as any,
                position: section.position ?? index,
                isVisible: section.isVisible ?? true,
              })),
            },
          },
          include: {
            sections: {
              orderBy: { position: "asc" },
            },
          },
        });
      });
    }

    return await prisma.page.update({
      where: { id },
      data: pageData,
      include: {
        sections: {
          orderBy: { position: "asc" },
        },
      },
    });
  } catch (e) {
    console.log("Error updating page:", e);
    return null;
  }
};

export const deletePage = async (id: string) => {
  try {
    return await prisma.page.delete({
      where: { id },
    });
  } catch (e) {
    console.log("Error deleting page:", e);
    return null;
  }
};
