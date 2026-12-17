/*
  Warnings:

  - You are about to drop the `PostOnTag` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Tag` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[userId]` on the table `PostOnSave` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[postId]` on the table `PostOnSave` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "PostOnTag" DROP CONSTRAINT "PostOnTag_postId_fkey";

-- DropForeignKey
ALTER TABLE "PostOnTag" DROP CONSTRAINT "PostOnTag_tagId_fkey";

-- DropTable
DROP TABLE "PostOnTag";

-- DropTable
DROP TABLE "Tag";

-- CreateIndex
CREATE UNIQUE INDEX "PostOnSave_userId_key" ON "PostOnSave"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "PostOnSave_postId_key" ON "PostOnSave"("postId");
