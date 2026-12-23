import type { Request, Response, NextFunction } from "express";

// Local imports
import { CustomRequest } from "../types";
import { RecipeServices } from "../services/recipe";
import {
  createRecipe,
  idValidator,
  idValidatorOnBody,
  recipeListValidator,
  updateRecipe,
} from "../middlewares/validations/rules";

import { validate } from "../middlewares/validations/validate";

export const RecipeControllers = {
  createRecipe: [
    createRecipe,
    validate(),
    async (req: CustomRequest, res: Response, next: NextFunction) => {
      const { title, content, ingredients } = req.body;
      const authorId = String(req.userId);
      const imagePath = req.file?.path;
      const status = req.body.status || "PENDING";
      const post = await RecipeServices.createRecipe({
        title,
        content,
        ingredients,
        authorId,
        imagePath,
        status,
      });
      res.status(201).json({
        message:
          post.status === "PENDING"
            ? "Created successfully."
            : post.status === "DRAFT"
              ? "Saved to draft successfully."
              : "Published successfully.",
      });
      // const publish = await RecipeServices.createRecipe({
      //   title,
      //   content,
      //   ingredients,
      //   authorId,
      //   imagePath,
      //   status
      // });
      // const draft = await RecipeServices.createRecipe({
      //   title,
      //   content,
      //   ingredients,
      //   authorId,
      //   imagePath,
      //   status
      // });
      // if (pending) {
      //   return res.status(201).json({ message: "Success." });
      // }
      // if (publish) {
      //   return res.status(201).json({ message: "Success." });
      // }
      // if (draft) {
      //   return res.status(201).json({ message: "Success." });
      // }
    },
  ],
  getPost: [
    idValidator,
    validate(),
    async (req: Request, res: Response, next: NextFunction) => {
      const { id } = req.params;
      const recipe = await RecipeServices.getPost(String(id));
      res.status(200).json({ message: "Got one recipe by id", recipe });
    },
  ],
  getPostList: [
    recipeListValidator,
    validate(),
    async (req: Request, res: Response, next: NextFunction) => {
      const limit = req.query.limit || 5;
      const lastCursor = req.query.cursor;
      const { recipes, hasNextPage, newCursor } =
        await RecipeServices.getPostList(
          +limit,
          lastCursor ? String(lastCursor) : undefined,
        );
      res
        .status(200)
        .json({ message: "Success", recipes, hasNextPage, newCursor });
    },
  ],
  updatePost: [
    updateRecipe,
    validate(),
    async (req: CustomRequest, res: Response, next: NextFunction) => {
      const { postId, title, content, ingredients } = req.body;
      const userId = String(req.userId);
      const imagePath = req.file?.path;
      const status = req.body.status;

      const recipe = await RecipeServices.updateRecipe(String(postId), userId, {
        title,
        content,
        ingredients,
        imagePath,
        status,
      });
      res.status(200).json({ message: "Updated recipe", recipe });
    },
  ],
  deletePost: [
    idValidatorOnBody,
    validate(),
    async (req: CustomRequest, res: Response, next: NextFunction) => {
      const { postId } = req.body;
      const userId = req.userId;
      await RecipeServices.deleteRecipe(postId, String(userId));
      res.status(200).json({ message: "Deleted post successfully" });
    },
  ],
  getBuiltPostList: [
    recipeListValidator,
    validate(),
    async (req: CustomRequest, res: Response, next: NextFunction) => {
      const authorId = String(req.userId);
      const limit = req.query.limit || 5;
      const lastCursor = req.query.cursor;

      const { formattedPosts, hasNextPage, newCursor } =
        await RecipeServices.getBuiltPostList(
          authorId,
          +limit,
          lastCursor ? String(lastCursor) : "",
        );
      res
        .status(200)
        .json({ message: "Success", formattedPosts, hasNextPage, newCursor });
    },
  ],
  // saveDraft: [
  //   createRecipe,
  //   validate(),
  //   async (req: CustomRequest, res: Response, next: NextFunction) => {
  //     const { title, content, ingredients } = req.body;
  //     const authorId = String(req.userId);
  //     const imagePath = req.file?.path;
  //     await RecipeServices.createRecipe({
  //       title,
  //       content,
  //       ingredients,
  //       authorId,
  //       imagePath,
  //     });
  //     res.status(201).json({ message: "Saved into draft post." });
  //   },
  // ],
};
