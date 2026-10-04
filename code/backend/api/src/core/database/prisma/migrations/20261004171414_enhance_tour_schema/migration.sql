-- AlterTable
ALTER TABLE "tours" ADD COLUMN     "exclusions" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "images" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "inclusions" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "is_featured" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "itinerary" JSONB DEFAULT '[]',
ADD COLUMN     "tour_type" VARCHAR(30) NOT NULL DEFAULT 'STANDARD';

-- CreateTable
CREATE TABLE "_DestinationToTours" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_DestinationToTours_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_DestinationToTours_B_index" ON "_DestinationToTours"("B");

-- CreateIndex
CREATE INDEX "tours_tour_type_idx" ON "tours"("tour_type");

-- CreateIndex
CREATE INDEX "tours_is_featured_idx" ON "tours"("is_featured");

-- AddForeignKey
ALTER TABLE "_DestinationToTours" ADD CONSTRAINT "_DestinationToTours_A_fkey" FOREIGN KEY ("A") REFERENCES "destinations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_DestinationToTours" ADD CONSTRAINT "_DestinationToTours_B_fkey" FOREIGN KEY ("B") REFERENCES "tours"("id") ON DELETE CASCADE ON UPDATE CASCADE;
