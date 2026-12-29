import type { Request, Response } from "express";
import {
    getAllMembers,
    addMember,
    deleteMemberById,
    getPlanById,
    addAPlan,
    getAllPlans,
    deletePlanById,
    addReward,
    getAllRewards,
    deleteRewardById,
} from "../services/memebership.service.js";
import type { MembershipInput, MembershipPlanInput, MembershipRewardInput } from "../services/memebership.service.js"
import { generateSlug } from "../utils/slugGenerator.js";
export const fetchAllMembers = async (req: Request, res: Response) => {
    let members = await getAllMembers();
    if (!members) {
        return res.json({
            message: "No members found "
        });
    }
    return res.json({
        data: members
    });
}
export const addAMember = async (req: Request, res: Response) => {
    try {
        const { email, phoneNumber, membershipPlanId, expiryDate, isActive } = req.body;

        if (!phoneNumber || !membershipPlanId) {
            return res.status(400).json({
                message: "Phone number and membership plan must be provided",
            });
        }

        const plan = await getPlanById(membershipPlanId);
        if (!plan) {
            return res.status(404).json({
                message: "Membership plan not found",
            });
        }

        const parsedExpiry = expiryDate ? new Date(expiryDate) : null;
        const computedExpiry =
            parsedExpiry && !Number.isNaN(parsedExpiry.getTime())
                ? parsedExpiry
                : new Date(Date.now() + plan.duration * 1000);

        const model: MembershipInput = {
            email: typeof email === "string" ? email.trim() : "",
            phoneNumber: String(phoneNumber).trim(),
            membershipPlanId,
            expiryDate: computedExpiry,
        };

        if (typeof isActive === "boolean") {
            model.isActive = isActive;
        }

        const member = await addMember(model);
        if (!member) {
            return res.status(500).json({ message: "Failed to add member" });
        }

        return res.status(201).json({ message: "Added a member", data: member });
    } catch (e) {
        console.log("Error At Membership Controller", e);
        return res.status(500).json({ message: "Failed to add member" });
    }
}
export const fetchAllPlans = async (req: Request, res: Response) => {
    let plans = await getAllPlans();
    if (!plans) {
        return res.status(400).json({ message: "No plans found." })
    }
    return res.status(200).json({ data: plans })
}
export const handleAddAPlan = async (req: Request, res: Response) => {
    try {

        const { name, description, price, duration } = req.body;
        console.log(req.body);
        if (!name || !description || !price || !duration) {
            return res.status(401).json({
                message: "name , description, price , duration are required"
            });
        }

        let model: MembershipPlanInput = {
            name: name,
            description: description,
            slug: generateSlug(name),
            price: price,
            duration: duration * 24 * 60 * 60,

        }
        await addAPlan(model);
        return res.json({ message: "Plan Added Successfully" })
    } catch (e) {
        console.log("Error At Membership Controller", e);
        return res.status(500).json({ message: "Failed to Add Plan" })
    }

}

export const fetchAllRewards = async (req: Request, res: Response) => {
    const rewards = await getAllRewards();
    if (!rewards) {
        return res.status(500).json({ message: "Failed to fetch rewards." });
    }
    return res.status(200).json({ data: rewards });
}

export const addAReward = async (req: Request, res: Response) => {
    try {
        const {
            name, description, rewardType, quantity, membershipPlanId, isPublished,
        } = req.body;

        if (!name || !description || !membershipPlanId) {
            return res.status(400).json({
                message: "Name, description and membership plan must be provided"
            });
        }

        const model: MembershipRewardInput = {
            name,
            slug: generateSlug(name),
            description,
            membershipPlanId,
        };

        if (rewardType) {
            model.rewardType = rewardType;
        }
        if (quantity !== undefined && quantity !== null) {
            model.quantity = Number(quantity);
        }
        if (typeof isPublished === "boolean") {
            model.isPublished = isPublished;
        }

        const reward = await addReward(model);
        if (!reward) {
            return res.status(500).json({ message: "Failed to add reward" });
        }

        return res.status(201).json({ message: "Added A Reward", data: reward });
    } catch (e) {
        console.log("Error At Membership Controller", e);
        return res.status(500).json({ message: "Failed to Add Reward" });
    }
}

const handleDeleteById = async (
    req: Request,
    res: Response,
    entityName: string,
    deleteFn: (id: string) => Promise<unknown | null>
) => {
    try {
        const { id } = req.params;
        if (!id || typeof id !== "string") {
            return res.status(400).json({ message: `${entityName} id is required` });
        }

        const deleted = await deleteFn(id);
        if (!deleted) {
            return res.status(404).json({ message: `${entityName} not found or failed to delete` });
        }

        return res.status(200).json({ message: `${entityName} deleted successfully`, data: deleted });
    } catch (e) {
        console.log("Error At Membership Controller", e);
        return res.status(500).json({ message: `Failed to delete ${entityName.toLowerCase()}` });
    }
}

export const deleteMember = (req: Request, res: Response) =>
    handleDeleteById(req, res, "Member", deleteMemberById);

export const deletePlan = (req: Request, res: Response) =>
    handleDeleteById(req, res, "Plan", deletePlanById);

export const deleteReward = (req: Request, res: Response) =>
    handleDeleteById(req, res, "Reward", deleteRewardById);