import { prisma } from "../config/prisma.js"
import type {
    MembershipInput,
    MembershipPlanInput,
    MembershipRewardInput,
    UpdateMembershipInput,
    UpdateMembershipPlanInput,
} from "../types/membership.js"


export const getAllMembers = async () => {
    try {
        let memberships = await prisma.membership.findMany({
            include: {
                membershipPlan: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        });
        return memberships;
    } catch (e) {
        console.log("Error at membership service: ", e)
        return null
    }

}

export const addMember = async (membership: MembershipInput) => {
    try {
        const created = await prisma.membership.create({
            data: membership,
            include: {
                membershipPlan: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        });
        return created;
    } catch (e) {
        console.log("Error at membership service: ", e);
        return null;
    }
}

export const getPlanById = async (id: string) => {
    try {
        return await prisma.membershipPlan.findUnique({
            where: { id },
        });
    } catch (e) {
        console.log("Error at membership service: ", e);
        return null;
    }
}


export const getAllPlans = async () => {
    try {
        let plans = await prisma.membershipPlan.findMany({
            include: {
                membershipRewards: {
                    where: { isPublished: true },
                    select: {
                        id: true,
                        name: true,
                        description: true,
                        rewardType: true,
                        quantity: true,
                    },
                },
            },
        });
        plans.map((items) => {
            return {
                ...items,
                duration: items.duration * 60 * 60 * 24
            }
        })
        return plans
    } catch (e) {
        console.log("Error at membership service: ", e)
        return null
    }

}

export const addAPlan = async (membershipPlan: MembershipPlanInput) => {
    try {
        await prisma.membershipPlan.create({
            data: membershipPlan
        })
    } catch (e) {
        console.log("Error at membership service: ", e)
    }
}

export const getAllRewards = async () => {
    try {
        const rewards = await prisma.membershipReward.findMany({
            include: {
                membershipPlan: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        });
        return rewards;
    } catch (e) {
        console.log("Error at membership service: ", e);
        return null;
    }
}

export const addReward = async (membershipReward: MembershipRewardInput) => {
    console.log(membershipReward);
    try {
        const reward = await prisma.membershipReward.create({
            data: membershipReward
        });
        return reward;
    } catch (e) {
        console.log("Error at membership service: ", e);
        return null;
    }
}

export const updateMemberById = async (id: string, data: UpdateMembershipInput) => {
    try {
        return await prisma.membership.update({
            where: { id },
            data,
            include: {
                membershipPlan: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        });
    } catch (e) {
        console.log("Error at membership service: ", e);
        return null;
    }
}

export const updatePlanById = async (id: string, data: UpdateMembershipPlanInput) => {
    try {
        return await prisma.membershipPlan.update({
            where: { id },
            data,
            include: {
                membershipRewards: {
                    where: { isPublished: true },
                    select: {
                        id: true,
                        name: true,
                        description: true,
                        rewardType: true,
                        quantity: true,
                    },
                },
            },
        });
    } catch (e) {
        console.log("Error at membership service: ", e);
        return null;
    }
}

export const deleteMemberById = async (id: string) => {
    try {
        return await prisma.membership.delete({
            where: { id },
        });
    } catch (e) {
        console.log("Error at membership service: ", e);
        return null;
    }
}

export const deletePlanById = async (id: string) => {
    try {
        return await prisma.membershipPlan.delete({
            where: { id },
        });
    } catch (e) {
        console.log("Error at membership service: ", e);
        return null;
    }
}

export const deleteRewardById = async (id: string) => {
    try {
        return await prisma.membershipReward.delete({
            where: { id },
        });
    } catch (e) {
        console.log("Error at membership service: ", e);
        return null;
    }
}

export {
    MembershipInput, MembershipPlanInput, MembershipRewardInput, UpdateMembershipInput, UpdateMembershipPlanInput
}