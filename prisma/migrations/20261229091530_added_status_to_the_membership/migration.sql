-- CreateEnum
CREATE TYPE "MembershipStatus" AS ENUM ('PENDING', 'PAYMENT_CONFIRMED', 'REJECTED', 'CANCELLED');

-- AlterTable
ALTER TABLE "Membership" ADD COLUMN     "name" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "status" "MembershipStatus" NOT NULL DEFAULT 'PENDING',
ALTER COLUMN "isActive" SET DEFAULT false;
