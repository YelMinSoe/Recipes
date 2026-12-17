import fs from "node:fs/promises";
import { RecipeRepos } from "../repos/recipe";
import { UserRepo } from "../repos/user";
import { RecipeTypes, UpdateRecipeTypes } from "../types";
import { errorResponse } from "../utils/errorResponse";
import path from "node:path";
import { join } from "../../generated/prisma/internal/prismaNamespace";

export const RecipeServices = {
  createRecipe: async (recipeData: RecipeTypes) => {
    const user = await UserRepo.findUserById(recipeData.authorId);
    if (!user) errorResponse(404, "Author not found");
    if (!recipeData.imagePath) {
      throw errorResponse(400, "Image is required");
    }
    console.log("Passed");
    return await RecipeRepos.buildRecipe(recipeData);
  },
  getPost: async (id: string) => {
    const recipe = await RecipeRepos.findRecipeById(id);
    if (!recipe) errorResponse(404, "Post not found");
    return await RecipeRepos.getPost(id);
  },
  getPostList: async (limit: number, lastCursor?: string) => {
    const recipes = await RecipeRepos.getPostList(limit, lastCursor);
    const hasNextPage = recipes.length > limit;
    if (hasNextPage) {
      recipes.pop();
    }
    const newCursor = recipes[recipes.length - 1].id;
    return { recipes, hasNextPage, newCursor };
  },
  updateRecipe: async (
    id: string,
    userId: string,
    recipeData: UpdateRecipeTypes,
  ) => {
    const recipe = await RecipeRepos.findRecipeById(id);
    if (!recipe) {
      if (recipeData.imagePath) {
        await fs.unlink(recipeData.imagePath).catch(console.error);
      }
      throw errorResponse(404, "Recipe not found");
    }
    if (userId !== recipe?.authorId) {
      if (recipeData.imagePath) {
        await fs.unlink(recipeData.imagePath).catch(console.error);
      }

      throw errorResponse(401, "Cannot update another user's post");
    }
    if (recipeData.imagePath && recipe.image?.path) {
      const oldPath = path.resolve(process.cwd(), recipe.image.path);

      try {
        await fs.unlink(oldPath);
        console.log("Old image deleted successfully!");
      } catch (error) {
        console.error("Failed to delete old image:", error);
      }
    }

    return await RecipeRepos.updateRecipe(String(recipe?.id), recipeData);
  },
  deleteRecipe: async (id: string, userId: string) => {
    const recipe = await RecipeRepos.findRecipeById(id);
    if (userId !== recipe?.authorId) {
      throw errorResponse(400, "Cannot delete another user's post");
    }
    await RecipeRepos.deleteRecipe(id);
    if (recipe.image?.path) {
      try {
        await fs.unlink(path.resolve(process.cwd(), recipe.image?.path));
        console.log(process.cwd());
      } catch (error) {
        console.log(error);
      }
    }
  },
};
