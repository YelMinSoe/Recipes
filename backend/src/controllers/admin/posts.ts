import { NextFunction, Response } from "express";
import { CustomRequest } from "../../types";
import { PostServices } from "../../services/admin/posts";
import {
  getPostListValidator,
  modifyStatus,
} from "../../middlewares/validations/rules";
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
  modifyStatus: [
    modifyStatus,
    validate(),
    async (req: CustomRequest, res: Response) => {
      const userId = String(req.userId);
      const { postId, status } = req.body;

      const post = await PostServices.modifyStatus(userId, postId, status);
      res.status(201).json({ message: `${post.status} successfully.` });
    },
  ],
};
