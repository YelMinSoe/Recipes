import { PostOnLikeRepos } from "../repos/postOnLike";
import { RecipeRepos } from "../repos/recipe";
import { UserRepo } from "../repos/user";
import { errorResponse } from "../utils/errorResponse";

export const PostOnLikeServices = {
  like: async (userId: string, postId: string) => {
    const user = await UserRepo.findUserById(userId);
    const post = await RecipeRepos.findRecipeById(postId);
    if (!user) {
      throw errorResponse(404, "User not found!");
    }
    if (!post) {
      throw errorResponse(404, "Post not found!");
    }
    if (
      post.status === "BANNED" ||
      post.status === "DRAFT" ||
      post.status === "PENDING"
    ) {
      throw errorResponse(400, "It is not allowed to like this post.");
    }
    const likedPost = await PostOnLikeRepos.findLikedPost(user.id, post.id);
    if (likedPost) {
      throw errorResponse(400, "Cannot like on liked post.");
    }
    return PostOnLikeRepos.like(user.id, post.id);
  },
  unlike: async (userId: string, postId: string) => {
    const user = await UserRepo.findUserById(userId);
    const post = await RecipeRepos.findRecipeById(postId);

    if (!user) {
      throw errorResponse(404, "User not found!");
    }
    if (!post) {
      throw errorResponse(404, "Post not found!");
    }
    if (
      post.status === "BANNED" ||
      post.status === "DRAFT" ||
      post.status === "PENDING"
    ) {
      throw errorResponse(400, "It is not allowed to unlike this post.");
    }
    const likedPost = await PostOnLikeRepos.findLikedPost(user.id, post.id);
    if (!likedPost) {
      throw errorResponse(404, "Liked post not found!");
    }
    return await PostOnLikeRepos.unlike(likedPost?.id);
  },
  totalLikeInOnePost: async (postId: string, userId: string) => {
    const user = await UserRepo.findUserById(userId);
    const post = await RecipeRepos.findRecipeById(postId);
    if (!user) {
      throw errorResponse(404, "User not found!");
    }
    if (!post) {
      throw errorResponse(404, "Post not found!");
    }
    return await PostOnLikeRepos.totalLikeInOnePost(post.id);
  },
  getLikedPost: async (userId: string) => {
    const user = await UserRepo.findUserById(userId);
    if (!user) {
      throw errorResponse(404, "User not found!");
    }
    return await PostOnLikeRepos.getLikedPost(user.id);
  },
};
