import { RecipeRepos } from "../repos/recipe";
import { UserRepo } from "../repos/user";
import { RecipeTypes } from "../types";
import { errorResponse } from "../utils/errorResponse";

export const RecipeServices = {
  createRecipe: async (recipeData: RecipeTypes) => {
    const user = UserRepo.findUserById(recipeData.authorId);
    if (!user) errorResponse(404, "Author not found");
    if (!recipeData.imagePath) {
      errorResponse(400, "Only JPEG, PNG,JPG or WebP images are allowed");
    }
    return await RecipeRepos.buildRecipe(recipeData);
  },
  getPost: async (id: string) => {
    const recipe = await RecipeRepos.findRecipeById(id);
    if (!recipe) errorResponse(404, "Post not found");
    return await RecipeRepos.getPost(id);
  },
};
