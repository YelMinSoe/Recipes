/*
  Warnings:

  - You are about to drop the `PostOnTag` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "PostOnTag" DROP CONSTRAINT "PostOnTag_postId_fkey";

-- DropForeignKey
ALTER TABLE "PostOnTag" DROP CONSTRAINT "PostOnTag_tagId_fkey";

-- DropTable
DROP TABLE "PostOnTag";
