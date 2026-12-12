/*
  Warnings:

  - Added the required column `BarInfoId` to the `OpeningHour` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "OpeningHour" ADD COLUMN     "BarInfoId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "OpeningHour" ADD CONSTRAINT "OpeningHour_BarInfoId_fkey" FOREIGN KEY ("BarInfoId") REFERENCES "BarInfo"("id") ON DELETE CASCADE ON UPDATE CASCADE;
