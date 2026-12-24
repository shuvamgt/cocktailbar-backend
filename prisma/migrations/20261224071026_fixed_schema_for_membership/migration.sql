/*
  Warnings:

  - Added the required column `membershipPlanId` to the `Membership` table without a default value. This is not possible if the table is not empty.
  - Added the required column `membershipPlanId` to the `MembershipReward` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Membership" ADD COLUMN     "membershipPlanId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "MembershipReward" ADD COLUMN     "membershipPlanId" TEXT NOT NULL,
ADD COLUMN     "quantity" INTEGER,
ADD COLUMN     "rewardType" TEXT,
ALTER COLUMN "isPublished" SET DEFAULT true;

-- AddForeignKey
ALTER TABLE "Membership" ADD CONSTRAINT "Membership_membershipPlanId_fkey" FOREIGN KEY ("membershipPlanId") REFERENCES "MembershipPlan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MembershipReward" ADD CONSTRAINT "MembershipReward_membershipPlanId_fkey" FOREIGN KEY ("membershipPlanId") REFERENCES "MembershipPlan"("id") ON DELETE CASCADE ON UPDATE CASCADE;
