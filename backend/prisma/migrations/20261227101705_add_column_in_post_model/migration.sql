/*
  Warnings:

  - Added the required column `categoryId` to the `Post` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
-- ALTER TABLE "Post" ADD COLUMN     "categoryId" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "Category" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

-- null
ALTER TABLE "Post" ADD COLUMN "categoryId" TEXT;

-- create updatedAt & createdAt
INSERT INTO "Category" ("id", "name", "updatedAt")
VALUES (gen_random_uuid()::text, 'General', CURRENT_TIMESTAMP);


-- update existing post
UPDATE "Post"
SET "categoryId" = (SELECT "id" FROM "Category" WHERE "name" = 'General' LIMIT 1);

-- not null
ALTER TABLE "Post" ALTER COLUMN "categoryId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "Post" ADD CONSTRAINT "Post_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE CASCADE ON UPDATE CASCADE;
