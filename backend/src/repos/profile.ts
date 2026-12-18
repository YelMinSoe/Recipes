import { prisma } from "../lib/prisma";

export const ProfileRepos = {
  build: async (userId: string, displayName: string, gender: string) => {
    return await prisma.profile.create({
      data: { userId, displayName, gender },
    });
  },
  getByUser: async (userId: string) => {
    return await prisma.profile.findUnique({
      where: { userId },
    });
  },
};
