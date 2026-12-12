import { prisma } from "../config/prisma.js";
import type { UpdateBarInfoInput } from "../types/barinfo.js";

const includeBarInfo = {
  socialLinks: true,
  openingHour: { orderBy: { from: "asc" } },
} as const;

export const getBarInfo = async () => {
  return prisma.barInfo.findFirst({
    orderBy: { id: "asc" },
    include: includeBarInfo,
  });
};

export const saveBarInfo = async (data: UpdateBarInfoInput) => {
  const existing = await prisma.barInfo.findFirst({
    orderBy: { id: "asc" },
  });

  const socialLinks = (data.socialLinks ?? [])
    .map((link) => ({ name: link.name.trim(), url: link.url.trim() }))
    .filter((link) => link.name && link.url);

  const openingHour = (data.openingHour ?? [])
    .map((hour) => {
      const from = hour.from.trim();
      const openingTime = hour.openingTime.trim();
      const closingTime = hour.closingTime.trim();
      const isClosed = Boolean(hour.isClosed);

      if (!from || (!isClosed && (!openingTime || !closingTime))) return null;

      return {
        from,
        to: hour.to?.trim() || null,
        openingTime,
        closingTime,
        isClosed,
      };
    })
    .filter((hour) => hour !== null);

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
        openingHour: {
          deleteMany: {},
          create: openingHour,
        },
      },
      include: includeBarInfo,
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
      openingHour: {
        create: openingHour,
      },
    },
    include: includeBarInfo,
  });
};
