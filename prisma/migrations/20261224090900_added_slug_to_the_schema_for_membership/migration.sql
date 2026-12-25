/*
  Warnings:

  - A unique constraint covering the columns `[slug]` on the table `MembershipPlan` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[slug]` on the table `MembershipReward` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `slug` to the `MembershipPlan` table without a default value. This is not possible if the table is not empty.
  - Added the required column `slug` to the `MembershipReward` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "MembershipPlan" ADD COLUMN     "slug" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "MembershipReward" ADD COLUMN     "slug" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "MembershipPlan_slug_key" ON "MembershipPlan"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "MembershipReward_slug_key" ON "MembershipReward"("slug");
