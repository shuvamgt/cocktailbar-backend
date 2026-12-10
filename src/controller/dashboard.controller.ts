import type { Request, Response } from "express";
import { prisma } from "../config/prisma.js";

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const [totalDrinks, totalCategories, totalSubscribers] =
      await Promise.all([
        prisma.drink.count(),
        prisma.category.count(),
        prisma.subscriber.count(),
        // prisma.subscriber.count({ where: { isSubscribed: true } }),
      ]);
      
    return res.json({
      data: {
       
          drinks: totalDrinks,
          categories: totalCategories,
          subscribers: totalSubscribers,
        //   activeSubscribers,
        
      },
    });
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return res.status(500).json({ message: "Couldn't fetch dashboard stats" });
  }
};
