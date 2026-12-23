import moment from "moment";
import { PostRepos } from "../../repos/admin/posts";
import { UserRepo } from "../../repos/user";
import { errorResponse } from "../../utils/errorResponse";
import { PostStatusTypes } from "../../types";
import { RecipeRepos } from "../../repos/recipe";

export const PostServices = {
  allPostList: async (
    userId: string,
    limit: number,
    lastCursor: string,
    searchQuery: string,
  ) => {
    const user = await UserRepo.findUserById(userId);
    if (!user) throw errorResponse(404, "User not found!");
    if (user.role !== "ADMIN") {
      throw errorResponse(403, "This action is not allowed");
    }
    const posts = await PostRepos.allPostList(limit, lastCursor, searchQuery);
    const hasNextPage = posts.length > limit;
    if (hasNextPage) posts.pop();

    const newCursor = posts.length > 0 ? posts[posts.length - 1].id : null;

    const formattedPosts = posts.map(({ updatedAt, ...posts }) => {
      return { ...posts, updatedAt: moment(updatedAt).fromNow() };
    });

    return { formattedPosts, hasNextPage, newCursor };
  },
  modifyStatus: async (
    userId: string,
    postId: string,
    status: PostStatusTypes,
  ) => {
    const post = await RecipeRepos.findRecipeById(postId);
    const user = await UserRepo.findUserById(userId);
    if (!user) throw errorResponse(404, "User not found!");
    if (!post) throw errorResponse(404, "Post not found!");
    if (post.status === "BANNED" && status === "BANNED") {
      throw errorResponse(400, "This post have already banned");
    }
    if (post.status === "PUBLISH" && status === "PUBLISH") {
      throw errorResponse(400, "This post have already banned");
    }
    return await PostRepos.modifyStatus(post.id, status);
  },
};
