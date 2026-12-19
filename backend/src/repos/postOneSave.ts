import { prisma } from "../lib/prisma";

export const PostOnSaveRepos = {
  findSavedPost: async (postId: string, userId: string) => {
    return await prisma.postOnSave.findUnique({
      where: { userId_postId: { userId, postId } },
    });
  },
  savePost: async (postId: string, userId: string) => {
    return await prisma.postOnSave.create({ data: { userId, postId } });
  },
  unsavePost: async (id: string) => {
    return await prisma.postOnSave.delete({
      where: { id },
    });
  },
  findPostOnSaveById: async (id: string) => {
    return await prisma.postOnSave.findUnique({ where: { id } });
  },
  getSavedPostList: async (userId: string) => {
    return await prisma.postOnSave.findMany({
      where: { userId },
      omit: { userId: true },
    });
  },
};
