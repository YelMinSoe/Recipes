// Local imports
import { prisma } from "../lib/prisma";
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
    return await prisma.post.findUnique({
      where: { id },
    });
  },
  findRecipeById: async (id: string) => {
    return await prisma.post.findUnique({ where: { id } });
  },
};
