import type { Request, Response } from "express";
import {
    getAllMembers,
    addMember,
    updateMemberById,
    deleteMemberById,
    getPlanById,
    addAPlan,
    getAllPlans,
    updatePlanById,
    deletePlanById,
    addReward,
    getAllRewards,
    deleteRewardById,
} from "../services/memebership.service.js";
import type {
    MembershipInput,
    MembershipPlanInput,
    MembershipRewardInput,
    UpdateMembershipInput,
    UpdateMembershipPlanInput,
} from "../services/memebership.service.js"
import type { MembershipStatus } from "../types/membership.js";
import { generateSlug } from "../utils/slugGenerator.js";

const VALID_MEMBERSHIP_STATUSES: MembershipStatus[] = ["PENDING", "PAYMENT_CONFIRMED", "REJECTED", "CANCELLED"];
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
        const { name, email, phoneNumber, membershipPlanId, expiryDate, isActive, status } = req.body;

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

        let normalizedStatus: MembershipStatus = "PENDING";
        if (status !== undefined) {
            const upper = String(status).toUpperCase() as MembershipStatus;
            if (!VALID_MEMBERSHIP_STATUSES.includes(upper)) {
                return res.status(400).json({
                    message: `status must be one of: ${VALID_MEMBERSHIP_STATUSES.join(", ")}`,
                });
            }
            normalizedStatus = upper;
        }

        const parsedExpiry = expiryDate ? new Date(expiryDate) : null;
        const computedExpiry =
            parsedExpiry && !Number.isNaN(parsedExpiry.getTime())
                ? parsedExpiry
                : new Date(Date.now() + plan.duration * 1000);

        const model: MembershipInput = {
            name: typeof name === "string" ? name.trim() : "",
            email: typeof email === "string" ? email.trim() : "",
            phoneNumber: String(phoneNumber).trim(),
            membershipPlanId,
            expiryDate: computedExpiry,
            status: normalizedStatus,
            isActive: typeof isActive === "boolean" ? isActive : normalizedStatus === "PAYMENT_CONFIRMED",
        };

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

export const updateMember = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        if (!id || typeof id !== "string") {
            return res.status(400).json({ message: "Member id is required" });
        }

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ message: "No update data provided" });
        }

        const { name, email, phoneNumber, membershipPlanId, expiryDate, isActive, status } = req.body;
        const data: UpdateMembershipInput = {};

        if (name !== undefined) data.name = String(name).trim();
        if (email !== undefined) data.email = String(email).trim();
        if (phoneNumber !== undefined) data.phoneNumber = String(phoneNumber).trim();
        if (membershipPlanId !== undefined) data.membershipPlanId = membershipPlanId;
        if (expiryDate !== undefined && expiryDate !== "") {
            const parsedExpiry = new Date(expiryDate);
            if (Number.isNaN(parsedExpiry.getTime())) {
                return res.status(400).json({ message: "expiryDate must be a valid date" });
            }
            data.expiryDate = parsedExpiry;
        }
        if (typeof isActive === "boolean") data.isActive = isActive;

        if (status !== undefined) {
            const upper = String(status).toUpperCase() as MembershipStatus;
            if (!VALID_MEMBERSHIP_STATUSES.includes(upper)) {
                return res.status(400).json({
                    message: `status must be one of: ${VALID_MEMBERSHIP_STATUSES.join(", ")}`,
                });
            }
            data.status = upper;
            if (typeof isActive !== "boolean") {
                data.isActive = upper === "PAYMENT_CONFIRMED";
            }
        }

        const updated = await updateMemberById(id, data);
        if (!updated) {
            return res.status(404).json({ message: "Member not found or failed to update" });
        }

        return res.status(200).json({ message: "Member updated successfully", data: updated });
    } catch (e) {
        console.log("Error At Membership Controller", e);
        return res.status(500).json({ message: "Failed to update member" });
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

        const { name, description, price, duration, isFeatured } = req.body;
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
        if (typeof isFeatured === "boolean") {
            model.isFeatured = isFeatured
        }

        await addAPlan(model);
        return res.json({ message: "Plan Added Successfully" })
    } catch (e) {
        console.log("Error At Membership Controller", e);
        return res.status(500).json({ message: "Failed to Add Plan" })
    }

}

export const updatePlan = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        if (!id || typeof id !== "string") {
            return res.status(400).json({ message: "Plan id is required" });
        }

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ message: "No update data provided" });
        }

        const { name, description, price, duration, isFeatured } = req.body;
        const data: UpdateMembershipPlanInput = {};

        if (name !== undefined) {
            const trimmedName = String(name).trim();
            if (!trimmedName) {
                return res.status(400).json({ message: "name cannot be empty" });
            }
            data.name = trimmedName;
            data.slug = generateSlug(trimmedName);
        }
        if (description !== undefined) {
            data.description = String(description).trim();
        }
        if (price !== undefined) {
            const parsedPrice = Number(price);
            if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
                return res.status(400).json({ message: "price must be a valid non-negative number" });
            }
            data.price = parsedPrice;
        }
        if (duration !== undefined) {
            const parsedDuration = Number(duration);
            if (Number.isNaN(parsedDuration) || parsedDuration <= 0) {
                return res.status(400).json({ message: "duration must be a positive number" });
            }
            data.duration = parsedDuration * 24 * 60 * 60;
        }
        if (typeof isFeatured === "boolean") {
            data.isFeatured = isFeatured;
        }

        if (Object.keys(data).length === 0) {
            return res.status(400).json({ message: "No valid update fields provided" });
        }

        const updated = await updatePlanById(id, data);
        if (!updated) {
            return res.status(404).json({ message: "Plan not found or failed to update" });
        }

        return res.status(200).json({ message: "Plan updated successfully", data: updated });
    } catch (e) {
        console.log("Error At Membership Controller", e);
        return res.status(500).json({ message: "Failed to update plan" });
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