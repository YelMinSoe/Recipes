import { NextFunction, Response } from "express";
import { CustomRequest } from "../../types";
import { PostServices } from "../../services/admin/posts";
import { getPostListValidator } from "../../middlewares/validations/rules";
import { validate } from "../../middlewares/validations/validate";

export const PostControllers = {
  allPostList: [
    getPostListValidator,
    validate(),
    async (req: CustomRequest, res: Response, next: NextFunction) => {
      const userId = String(req.userId);
      const limit = req.query.limit || 10;
      const lastCursor = req.query.cursor;
      const searchQuery = req.query.searchQuery;
      const { formattedPosts, hasNextPage, newCursor } =
        await PostServices.allPostList(
          userId,
          +limit,
          lastCursor ? String(lastCursor) : "",
          searchQuery ? String(searchQuery) : "",
        );
      res.status(200).json({
        message:
          formattedPosts.length > 0
            ? "Success"
            : "No post found with this searching.",
        formattedPosts,
        hasNextPage,
        newCursor,
      });
    },
  ],
};
