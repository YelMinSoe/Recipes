import type { Request, Response, NextFunction } from "express";

// Local imports
import { CustomRequest } from "../types";
import { RecipeServices } from "../services/recipe";
import { RecipeTypes } from "../types/index";
import { createRecipe } from "../middlewares/validations/recipe";
import { validationResult } from "express-validator";
import { errorResponse } from "../utils/errorResponse";

export const RecipeControllers = {
  createRecipe: [
    createRecipe,
    async (req: CustomRequest, res: Response, next: NextFunction) => {
      const errors = validationResult(req).array({ onlyFirstError: true });
      if (errors.length > 0) {
        const message = errors[0].msg;
        return next(errorResponse(400, message));
      }
      const { title, content, ingredients } = req.body;
      const authorId = String(req.userId);
      const imagePath = req.file?.path ?? "";
      console.log(imagePath);
      const recipe = await RecipeServices.createRecipe({
        title,
        content,
        ingredients,
        authorId,
        imagePath,
      });
      res.status(201).json({
        message: "Recipe created successfully",
        recipe,
      });
    },
  ],
};
