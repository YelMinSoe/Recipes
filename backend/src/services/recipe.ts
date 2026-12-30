import fs from "node:fs/promises";
import { RecipeRepos } from "../repos/recipe";
import { UserRepo } from "../repos/user";
import { RecipeTypes, UpdateRecipeTypes } from "../types";
import { errorResponse } from "../utils/errorResponse";
import path from "node:path";
import { join } from "../../generated/prisma/internal/prismaNamespace";
import moment from "moment";
import { CategoryRepos } from "../repos/admin/category";

export const RecipeServices = {
  createRecipe: async (recipeData: RecipeTypes) => {
    const user = await UserRepo.findUserById(recipeData.authorId);
    if (!user) throw errorResponse(404, "Author not found");
    if (!recipeData.imagePath) {
      throw errorResponse(400, "Image is required");
    }
    const category = CategoryRepos.findById(recipeData.categoryId);
    if (!category) throw errorResponse(404, "Category nof found!");

    return await RecipeRepos.buildRecipe(recipeData);
  },
  getPost: async (id: string, userId: string) => {
    const recipe = await RecipeRepos.findRecipeById(id);
    const user = await UserRepo.findUserById(userId);
    if (!user) throw errorResponse(404, "Author not found");
    if (!recipe) errorResponse(404, "Post not found");
    const post = await RecipeRepos.getPost(String(recipe?.id), user.id);
    const formattedRecipe = {
      ...post,
      updatedAt: moment(post?.updatedAt).fromNow(),
    };
    return { formattedRecipe };
  },
  getPostList: async (
    userId: string,
    limit: number,
    searchQuery: string,
    lastCursor?: string,
  ) => {
    const user = await UserRepo.findUserById(userId);
    if (!user) throw errorResponse(404, "Author not found");

    const recipes = await RecipeRepos.getPostList(
      user.id,
      limit,
      searchQuery,
      lastCursor,
    );
    const hasNextPage = recipes.length > limit;
    if (hasNextPage) {
      recipes.pop();
    }
    const newCursor =
      recipes.length > 0 ? recipes[recipes.length - 1].id : null;

    const formattedRecipes = recipes.map(({ updatedAt, ...recipes }) => {
      return { ...recipes, formattedUpdatedAt: moment(updatedAt).fromNow() };
    });
    return { formattedRecipes, hasNextPage, newCursor };
  },
  updateRecipe: async (
    id: string,
    userId: string,
    recipeData: UpdateRecipeTypes,
  ) => {
    const recipe = await RecipeRepos.findRecipeById(id);
    const user = await UserRepo.findUserById(userId);
    if (!user) errorResponse(404, "User not found!");
    if (!recipe) {
      if (recipeData.imagePath) {
        await fs.unlink(recipeData.imagePath).catch(console.error);
      }
      throw errorResponse(404, "Recipe not found");
    }
    if (user?.id !== recipe?.authorId) {
      if (recipeData.imagePath) {
        await fs.unlink(recipeData.imagePath).catch(console.error);
      }

      throw errorResponse(401, "Cannot update another user's post");
    }
    if (recipeData.imagePath && recipe.image?.path) {
      const oldPath = path.resolve(process.cwd(), recipe.image.path);

      try {
        await fs.unlink(oldPath);
      } catch (error) {
        console.error("Failed to delete old image:", error);
      }
    }
    // const previousStatus = recipe.status;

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
      } catch (error) {
        console.log(error);
      }
    }
  },
  getBuiltPostList: async (
    authorId: string,
    limit: number,
    lastCursor: string,
  ) => {
    const user = await UserRepo.findUserById(authorId);
    if (!user) errorResponse(404, "User not found!");

    const posts = await RecipeRepos.getBuiltPostList(
      user!.id,
      limit,
      lastCursor,
    );
    const hasNextPage = posts.length > limit;
    if (hasNextPage) posts.pop();
    const newCursor = posts[posts.length - 1].id;
    const formattedPosts = posts.map(({ updatedAt, ...post }) => {
      return { ...post, updatedAtFromNow: moment(updatedAt).fromNow() };
    });
    return { formattedPosts, hasNextPage, newCursor };
  },
  // saveDraft: async (recipeData: RecipeTypes) => {
  //   const user = await UserRepo.findUserById(recipeData.authorId);
  //   if (!user) errorResponse(404, "Author not found");
  //   if (!recipeData.imagePath) {
  //     throw errorResponse(400, "Image is required");
  //   }
  //   return await RecipeRepos.saveDraft(recipeData);
  // },
};
