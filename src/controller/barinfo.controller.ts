import type { Request, Response } from "express";
import { getBarInfo, saveBarInfo } from "../services/barinfo.service.js";
import type { SocialLinkInput } from "../types/barinfo.js";

const clean = (value: unknown): string | null => {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

export const fetchBarInfo = async (_req: Request, res: Response) => {
  try {
    const bar = await getBarInfo();

    return res.json({
      data: bar,
    });
  } catch (e) {
    console.log("Error At Controller: ", e);
    return res.status(500).json({
      message: "Couldn't fetch bar information",
    });
  }
};

export const updateBarInfo = async (req: Request, res: Response) => {
  try {
    const name = clean(req.body?.name);

    if (!name) {
      return res.status(400).json({
        message: "Bar name is required",
      });
    }

    const rawLinks = Array.isArray(req.body?.socialLinks) ? req.body.socialLinks : [];
    const socialLinks = rawLinks
      .map((link: unknown) => {
        const linkName = clean((link as { name?: unknown })?.name);
        const url = clean((link as { url?: unknown })?.url);
        return linkName && url ? { name: linkName, url } : null;
      })
      .filter((link: SocialLinkInput | null): link is SocialLinkInput => link !== null);

    const bar = await saveBarInfo({
      name,
      email: clean(req.body?.email),
      address: clean(req.body?.address),
      about: clean(req.body?.about),
      phone: clean(req.body?.phone),
      logoUrl: clean(req.body?.logoUrl),
      socialLinks,
    });

    return res.json({
      message: "Bar information updated",
      data: bar,
    });
  } catch (e) {
    console.log("Error At Controller: ", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};
