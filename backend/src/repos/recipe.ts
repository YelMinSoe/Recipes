// Local imports

import { prisma, prismaExt } from "../lib/prisma";
import { RecipeTypes } from "../types";

export const RecipeRepos = {
  buildRecipe: async (recipeData: RecipeTypes) => {
    const { imagePath, ...rest } = recipeData;
    return await prisma.post.create({
      data: {
        ...rest,
        image: { create: { path: imagePath } },
      },
    });
  },
  getPostByPagination: async () => {
    return await prisma.post.findMany({
      take: 6,
      orderBy: { createdAt: "desc" },
    });
  },
  getPost: async (id: string) => {
    return await prismaExt.post.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
        content: true,
        ingredients: true,
        author: {
          select: {
            name: true,
          },
        },
        updatedAt: true,
        image: {
          select: {
            path: true,
          },
        },
      },
    });
  },
  findRecipeById: async (id: string) => {
    return await prisma.post.findUnique({ where: { id } });
  },
};
