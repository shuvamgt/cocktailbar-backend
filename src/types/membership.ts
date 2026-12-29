export interface MembershipInput {
    email: string,
    phoneNumber: string,
    membershipPlanId: string,
    expiryDate: Date,
    isActive?: boolean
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
}