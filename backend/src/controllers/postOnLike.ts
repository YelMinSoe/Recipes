import { Response, Request } from "express";
import { CustomRequest } from "../types";
import { PostOnLikeServices } from "../services/postOnLike";
import { like, unlike } from "../middlewares/validations/rules";
import { validate } from "../middlewares/validations/validate";

export const PostOnLikeControllers = {
  like: [
    like,
    validate(),
    async (req: CustomRequest, res: Response) => {
      const userId = String(req.userId);
      const { postId } = req.body;

      await PostOnLikeServices.like(userId, postId);
      res.status(201).json({ message: "Liked successfully" });
    },
  ],

  unlike: [
    unlike,
    validate(),
    async (req: CustomRequest, res: Response) => {
      const userId = String(req.userId);
      const { postId } = req.body;

      await PostOnLikeServices.unlike(userId, postId);
      res.status(201).json({ message: "Unliked successfully" });
    },
  ],
  totalLike: async (req: CustomRequest, res: Response) => {
    const userId = String(req.userId);
    const { postId } = req.body;
    const totalCountLikeInOnePost = await PostOnLikeServices.totalLikeInOnePost(
      postId,
      userId,
    );
    res.status(200).json({ message: "Success", totalCountLikeInOnePost });
  },
  getLikedPost: async (req: CustomRequest, res: Response) => {
    const userId = String(req.userId);
    const likedPost = await PostOnLikeServices.getLikedPost(userId);
    res.status(200).json({ message: "Success", likedPost });
  },
};
