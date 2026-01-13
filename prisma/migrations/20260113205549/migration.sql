/*
  Warnings:

  - You are about to drop the column `hardwareId` on the `UserSubscription` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "PlanTerms" AS ENUM ('DAILY', 'WEEKLY', 'MONTHLY', 'FRTNIGHTLY', 'YEARLY');

-- AlterTable
ALTER TABLE "Plan" ADD COLUMN     "term" "PlanTerms" NOT NULL DEFAULT 'MONTHLY',
ALTER COLUMN "price" SET DEFAULT 5.00,
ALTER COLUMN "maxRequests" SET DEFAULT 2000,
ALTER COLUMN "trialDays" SET DEFAULT 0;

-- AlterTable
ALTER TABLE "UserSubscription" DROP COLUMN "hardwareId";

-- CreateTable
CREATE TABLE "SubscriptionDevice" (
    "id" SERIAL NOT NULL,
    "userSubscriptionId" INTEGER NOT NULL,
    "hardwareId" TEXT NOT NULL,
    "deviceName" TEXT,
    "lastUsedAt" TIMESTAMP(3),
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SubscriptionDevice_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "SubscriptionDevice_hardwareId_idx" ON "SubscriptionDevice"("hardwareId");

-- CreateIndex
CREATE UNIQUE INDEX "SubscriptionDevice_userSubscriptionId_hardwareId_key" ON "SubscriptionDevice"("userSubscriptionId", "hardwareId");

-- AddForeignKey
ALTER TABLE "SubscriptionDevice" ADD CONSTRAINT "SubscriptionDevice_userSubscriptionId_fkey" FOREIGN KEY ("userSubscriptionId") REFERENCES "UserSubscription"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
