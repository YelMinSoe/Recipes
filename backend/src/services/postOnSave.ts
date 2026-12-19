import { PostOnSaveRepos } from "../repos/postOneSave";
import { RecipeRepos } from "../repos/recipe";
import { UserRepo } from "../repos/user";
import { errorResponse } from "../utils/errorResponse";

export const PostOnSaveServices = {
  savePost: async (postId: string, userId: string) => {
    const user = await UserRepo.findUserById(userId);
    const post = await RecipeRepos.findRecipeById(postId);
    const savedPost = await PostOnSaveRepos.findSavedPost(postId, userId);

    if (!user) {
      throw errorResponse(404, "User not found");
    }
    if (!post) {
      throw errorResponse(404, "Post not found");
    }
    if (savedPost) {
      throw errorResponse(400, "Cannot save on saved post");
    }

    return await PostOnSaveRepos.savePost(post.id, user.id);
  },
  unsavePost: async (id: string, postId: string, userId: string) => {
    const postOnSave = await PostOnSaveRepos.findPostOnSaveById(id);
    const user = await UserRepo.findUserById(userId);
    const post = await RecipeRepos.findRecipeById(postId);
    if (!postOnSave) {
      throw errorResponse(404, "Not found post on save");
    }
    if (!user) {
      throw errorResponse(404, "User not found");
    }
    if (!post) {
      throw errorResponse(404, "Post not found");
    }
    return await PostOnSaveRepos.unsavePost(postOnSave.id);
  },
  getSavedPostList: async (userId: string) => {
    const user = await UserRepo.findUserById(userId);
    if (!user) {
      throw errorResponse(404, "User not found");
    }
    return await PostOnSaveRepos.getSavedPostList(user.id);
  },
};
