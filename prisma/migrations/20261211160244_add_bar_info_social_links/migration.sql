-- AlterTable
ALTER TABLE "BarInfo" ADD COLUMN     "logoUrl" TEXT;

-- CreateTable
CREATE TABLE "SocialLinks" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "BarInfoId" TEXT NOT NULL,

    CONSTRAINT "SocialLinks_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "SocialLinks" ADD CONSTRAINT "SocialLinks_BarInfoId_fkey" FOREIGN KEY ("BarInfoId") REFERENCES "BarInfo"("id") ON DELETE CASCADE ON UPDATE CASCADE;
