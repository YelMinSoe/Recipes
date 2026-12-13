import { RecipeRepos } from "../repos/recipe";
import { UserRepo } from "../repos/user";
import { RecipeTypes } from "../types";
import { errorResponse } from "../utils/errorResponse";

export const RecipeServices = {
  createRecipe: async (recipeData: RecipeTypes) => {
    const user = UserRepo.findUserById(recipeData.authorId);
    if (!user) errorResponse(404, "Author not found");
    return await RecipeRepos.buildRecipe(recipeData);
  },
};
