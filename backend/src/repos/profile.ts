import { prisma, prismaExt } from "../lib/prisma";
import { ProfileDataTypes } from "../types";

export const ProfileRepos = {
  build: async (userId: string, displayName: string, gender: string) => {
    return await prisma.profile.create({
      data: { userId, displayName, gender },
    });
  },
  getByUserId: async (userId: string) => {
    return await prisma.profile.findUnique({
      where: { userId },
      omit: { userId: true },
    });
  },
  getByProfileId: async (profileId: string) => {
    return await prisma.profile.findUnique({
      where: { id: profileId },
    });
  },
  modify: async (profileData: ProfileDataTypes) => {
    const { userId, profileId, ...updateData } = profileData;
    return await prisma.profile.update({
      where: { id: profileId, userId },
      data: updateData,
      omit: { userId: true },
    });
  },
  drop: async (userId: string, profileId: string) => {
    return await prisma.profile.delete({
      where: { id: profileId, userId },
    });
  },
};
