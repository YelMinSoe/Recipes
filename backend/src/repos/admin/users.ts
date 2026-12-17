import { prisma } from "../../lib/prisma";
import { UserStatusTypes } from "../../types";

export const AdminUserRepos = {
  getAllUser: async () => {
    return await prisma.user.findMany({
      select: {
        name: true,
        email: true,
        role: true,
        userStatus: true,
      },
    });
  },
  modifyUserByAdmin: async (userId: string, status: UserStatusTypes) => {
    return await prisma.$transaction(async (txPrisma) => {
      await txPrisma.user.update({
        where: { id: userId },
        data: { userStatus: status },
      });
      if (status === "BANNED") {
        await txPrisma.session.deleteMany({ where: { userId } }); // while banned user using app, if that user request new request , that user will be logout
      }
    });
  },
};
