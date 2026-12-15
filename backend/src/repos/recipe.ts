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
};
