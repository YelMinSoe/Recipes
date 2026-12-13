// Local imports
import { prisma } from "../lib/prisma";
import { RecipeTypes } from "../types";

export const RecipeRepos = {
  buildRecipe: async (recipeData: RecipeTypes) => {
    return await prisma.post.create({
      data: recipeData,
    });
  },
};
