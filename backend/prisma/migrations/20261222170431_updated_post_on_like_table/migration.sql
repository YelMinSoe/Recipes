/*
  Warnings:

  - A unique constraint covering the columns `[userId,postId]` on the table `PostOnLike` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "PostOnLike_userId_postId_key" ON "PostOnLike"("userId", "postId");
