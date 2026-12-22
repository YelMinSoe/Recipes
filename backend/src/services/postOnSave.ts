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
    if (
      post.status === "DRAFT" ||
      post.status === "PENDING" ||
      post.status === "BANNED"
    ) {
      throw errorResponse(400, "It is not allowed to save the post");
    }
    if (savedPost) {
      throw errorResponse(400, "Cannot save on saved post");
    }

    return await PostOnSaveRepos.savePost(post.id, user.id);
  },
  unsavePost: async (postId: string, userId: string) => {
    const user = await UserRepo.findUserById(userId);
    const post = await RecipeRepos.findRecipeById(postId);
    if (!user) {
      throw errorResponse(404, "User not found");
    }
    if (!post) {
      throw errorResponse(404, "Post not found");
    }
    const postOnSave = await PostOnSaveRepos.findSavedPost(post.id, user.id);
    if (!postOnSave) {
      throw errorResponse(404, "Saved post not found!");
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
