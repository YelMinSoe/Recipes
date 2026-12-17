/*
  Warnings:

  - A unique constraint covering the columns `[userId,postId]` on the table `PostOnSave` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "PostOnSave_userId_postId_key" ON "PostOnSave"("userId", "postId");
