import { prisma } from "../../lib/prisma";

export const PostRepos = {
  allPostList: async (
    limit: number,
    lastCursor: string,
    searchQuery: string,
  ) => {
    return await prisma.post.findMany({
      take: limit + 1,
      skip: lastCursor ? 1 : 0,
      cursor: lastCursor ? { id: lastCursor } : undefined,
      where: searchQuery
        ? { title: { contains: searchQuery, mode: "insensitive" } }
        : {},
      select: {
        id: true,
        title: true,
        authorId: true,
        status: true,
        updatedAt: true,
      },
    });
  },
};
