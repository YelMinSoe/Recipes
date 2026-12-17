import { prisma } from "../../lib/prisma";

export const UserRepos = {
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
};
