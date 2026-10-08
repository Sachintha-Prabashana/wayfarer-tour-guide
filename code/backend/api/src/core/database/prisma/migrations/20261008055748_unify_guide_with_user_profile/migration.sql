/*
  Warnings:

  - You are about to drop the `guides` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "bookings" DROP CONSTRAINT "bookings_assigned_guide_id_fkey";

-- DropTable
DROP TABLE "guides";

-- CreateTable
CREATE TABLE "guide_profiles" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "sltda_license_no" VARCHAR(50),
    "guide_type" VARCHAR(50) NOT NULL DEFAULT 'NATIONAL_GUIDE',
    "languages" TEXT[] DEFAULT ARRAY['English']::TEXT[],
    "experience_years" INTEGER NOT NULL DEFAULT 1,
    "rating" DECIMAL(2,1) NOT NULL DEFAULT 5.0,
    "specialties" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "daily_rate_usd" DECIMAL(10,2),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "guide_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "guide_profiles_user_id_key" ON "guide_profiles"("user_id");

-- CreateIndex
CREATE INDEX "guide_profiles_user_id_idx" ON "guide_profiles"("user_id");

-- CreateIndex
CREATE INDEX "guide_profiles_guide_type_idx" ON "guide_profiles"("guide_type");

-- AddForeignKey
ALTER TABLE "guide_profiles" ADD CONSTRAINT "guide_profiles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_assigned_guide_id_fkey" FOREIGN KEY ("assigned_guide_id") REFERENCES "guide_profiles"("id") ON DELETE SET NULL ON UPDATE CASCADE;
