import { prisma } from "../config/prisma.js"
export interface MembershipPlanInput {
    name: string,
    slug: string,
    description: string,
    price: number,
    duration: number
}

export const getAllMembers = async () => {
    try {
        let memberships = await prisma.membership.findMany();
        return memberships;
    } catch (e) {
        console.log("Error at membership service: ", e)
        return null
    }

}


export const getAllPlans = async () => {
    try {
        let plans = await prisma.membershipPlan.findMany();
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