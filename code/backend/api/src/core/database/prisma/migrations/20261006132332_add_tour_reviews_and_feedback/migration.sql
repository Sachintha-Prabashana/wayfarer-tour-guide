-- DropForeignKey
ALTER TABLE "reviews" DROP CONSTRAINT "reviews_booking_id_fkey";

-- AlterTable
ALTER TABLE "bookings" ADD COLUMN     "assigned_guide_id" INTEGER;

-- AlterTable
ALTER TABLE "reviews" ADD COLUMN     "admin_replied_at" TIMESTAMP(3),
ADD COLUMN     "admin_reply" TEXT,
ADD COLUMN     "author_avatar" TEXT,
ADD COLUMN     "author_country" VARCHAR(100),
ADD COLUMN     "author_email" VARCHAR(150),
ADD COLUMN     "booking_ref" VARCHAR(50),
ADD COLUMN     "images" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "is_featured" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "is_verified" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "subRatings" JSONB DEFAULT '{}',
ADD COLUMN     "title" VARCHAR(200),
ADD COLUMN     "tour_id" INTEGER,
ALTER COLUMN "booking_id" DROP NOT NULL,
ALTER COLUMN "review_token" DROP NOT NULL;

-- CreateTable
CREATE TABLE "guides" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "sltda_license_no" VARCHAR(50),
    "guide_type" VARCHAR(50) NOT NULL DEFAULT 'NATIONAL_GUIDE',
    "languages" TEXT[] DEFAULT ARRAY['English']::TEXT[],
    "experience_years" INTEGER NOT NULL DEFAULT 1,
    "rating" DECIMAL(2,1) NOT NULL DEFAULT 5.0,
    "avatar" TEXT,
    "bio" TEXT,
    "specialties" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "daily_rate_usd" DECIMAL(10,2),
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "guides_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "guides_phone_key" ON "guides"("phone");

-- CreateIndex
CREATE UNIQUE INDEX "guides_email_key" ON "guides"("email");

-- CreateIndex
CREATE INDEX "guides_is_active_idx" ON "guides"("is_active");

-- CreateIndex
CREATE INDEX "guides_guide_type_idx" ON "guides"("guide_type");

-- CreateIndex
CREATE INDEX "reviews_tour_id_status_idx" ON "reviews"("tour_id", "status");

-- CreateIndex
CREATE INDEX "reviews_is_featured_idx" ON "reviews"("is_featured");

-- AddForeignKey
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_assigned_guide_id_fkey" FOREIGN KEY ("assigned_guide_id") REFERENCES "guides"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_tour_id_fkey" FOREIGN KEY ("tour_id") REFERENCES "tours"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_booking_id_fkey" FOREIGN KEY ("booking_id") REFERENCES "bookings"("id") ON DELETE SET NULL ON UPDATE CASCADE;
