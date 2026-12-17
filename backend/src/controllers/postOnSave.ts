import type { Response, NextFunction } from "express";
import { CustomRequest } from "../types";
import { PostOnSaveServices } from "../services/postOnSave";
import {
  idValidatorOnBody,
  postOnSaveValidator,
} from "../middlewares/validations/rules";
import { validate } from "../middlewares/validations/validate";

export const PostOnSaveControllers = {
  savePost: [
    idValidatorOnBody,
    validate(),
    async (req: CustomRequest, res: Response, next: NextFunction) => {
      const { postId } = req.body;
      const userId = req.userId;
      console.log(userId);
      await PostOnSaveServices.savePost(postId, String(userId));
      res.status(200).json({ message: "Saved post" });
    },
  ],
  unsavePost: [
    postOnSaveValidator,
    validate(),
    async (req: CustomRequest, res: Response, next: NextFunction) => {
      const { postOnSaveId, postId } = req.body;
      const userId = String(req.userId);
      await PostOnSaveServices.unsavePost(postOnSaveId, postId, userId);
      res.status(200).json({ message: "Unsaved post" });
    },
  ],
};
