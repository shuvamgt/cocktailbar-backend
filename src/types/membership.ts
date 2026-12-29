export type MembershipStatus = "PENDING" | "PAYMENT_CONFIRMED" | "REJECTED" | "CANCELLED";

export interface MembershipInput {
    name?: string,
    email: string,
    phoneNumber: string,
    membershipPlanId: string,
    expiryDate: Date,
    isActive?: boolean,
    status?: MembershipStatus,
}

export interface UpdateMembershipInput {
    name?: string,
    email?: string,
    phoneNumber?: string,
    membershipPlanId?: string,
    expiryDate?: Date,
    isActive?: boolean,
    status?: MembershipStatus,
}
export interface MembershipRewardInput {
    name: string,
    slug: string,
    description: string,
    membershipPlanId: string,
    rewardType?: string,
    quantity?: number,
    isPublished?: boolean
}
export interface MembershipPlanInput {
    name: string,
    slug: string,
    description: string,
    price: number,
    duration: number
    isFeatured?: Boolean
}

export interface UpdateMembershipPlanInput {
    name?: string,
    slug?: string,
    description?: string,
    price?: number,
    duration?: number,
    isFeatured?: boolean,
}