import type { Request, Response } from "express";
import { getAllMembers, addAPlan, getAllPlans } from "../services/memebership.service.js";
import type { MembershipPlanInput } from "../services/memebership.service.js"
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

    res.json({ message: "added a member" });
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
    res.json({ message: "Fetched all rewards" });
}
type MembershipRewardRequest = {
    name: string,
    slug: string,
    description: string,
    rewardType?: string,
    quantity?: number,
}
export const addAReward = async (req: Request, res: Response) => {
    const {
        name, description, rewardType, quantity, membershipPlanId,
    } = req.body;

    let model: MembershipRewardRequest = {
        name: "",
        slug: "",
        description: ""
    }
    if (!name || !description || !membershipPlanId) {
        return res.json({
            message: "Name, description and membership plan must be provided"
        });
    }
    model.name = name;
    model.slug = generateSlug(name);
    model.description = description;
    if (rewardType) {
        model.rewardType = rewardType
    }
    if (quantity) {
        model.quantity = quantity
    }
    res.json({ message: "Added A Reward" });
}