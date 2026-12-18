import { email } from "better-auth";
import { Prisma } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";
import { UserStatusTypes } from "../../types";

export const AdminUserRepos = {
  getUserList: async (
    limit: number,
    lastCursor: string,
    searchQuery?: string,
  ) => {
    return await prisma.user.findMany({
      take: limit + 1,
      cursor: lastCursor ? { id: lastCursor } : undefined,
      skip: lastCursor ? 1 : 0,
      where: searchQuery
        ? {
            OR: [
              // why OR? default is AND and we can search user by name or email. we don't need both email and also name to find user
              { email: { contains: searchQuery, mode: "insensitive" } },
              { name: { contains: searchQuery, mode: "insensitive" } },
            ],
          }
        : {},
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        userStatus: true,
      },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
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
