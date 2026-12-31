import { prisma } from "../lib/prisma";

export const PostOnLikeRepos = {
  like: async (userId: string, postId: string) => {
    return await prisma.postOnLike.create({ data: { userId, postId } });
  },
  findLikedPost: async (userId: string, postId: string) => {
    return await prisma.postOnLike.findUnique({
      where: { userId_postId: { userId, postId } },
    });
  },
  unlike: async (id: string) => {
    return await prisma.postOnLike.delete({ where: { id } });
  },
  findById: async (id: string) => {
    return await prisma.postOnLike.findUnique({ where: { id } });
  },
  totalLikeInOnePost: async (postId: string) => {
    return await prisma.postOnLike.count({ where: { postId } });
  },
  getLikedPost: async (userId: string) => {
    return await prisma.postOnLike.findMany({ where: { userId } });
  },
};
