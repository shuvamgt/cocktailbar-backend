import { prisma } from "../config/prisma.js";
import type { UpdateBarInfoInput } from "../types/barinfo.js";

const includeSocialLinks = { socialLinks: true } as const;

export const getBarInfo = async () => {
  return prisma.barInfo.findFirst({
    orderBy: { id: "asc" },
    include: includeSocialLinks,
  });
};

export const saveBarInfo = async (data: UpdateBarInfoInput) => {
  const existing = await prisma.barInfo.findFirst({
    orderBy: { id: "asc" },
  });

  const socialLinks = (data.socialLinks ?? [])
    .map((link) => ({ name: link.name.trim(), url: link.url.trim() }))
    .filter((link) => link.name && link.url);

  if (existing) {
    return prisma.barInfo.update({
      where: { id: existing.id },
      data: {
        name: data.name ?? existing.name,
        email: data.email ?? null,
        address: data.address ?? null,
        about: data.about ?? null,
        phone: data.phone ?? null,
        logoUrl: data.logoUrl ?? null,
        socialLinks: {
          deleteMany: {},
          create: socialLinks,
        },
      },
      include: includeSocialLinks,
    });
  }

  return prisma.barInfo.create({
    data: {
      name: data.name ?? "Bar",
      email: data.email ?? null,
      address: data.address ?? null,
      about: data.about ?? null,
      phone: data.phone ?? null,
      logoUrl: data.logoUrl ?? null,
      socialLinks: {
        create: socialLinks,
      },
    },
    include: includeSocialLinks,
  });
};
