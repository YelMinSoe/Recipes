// Local imports
import { prisma } from "../lib/prisma";

export const UserRepo = {
  findUserById: async (id: string) => {
    return await prisma.user.findUnique({
      where: { id },
    });
  },
};
