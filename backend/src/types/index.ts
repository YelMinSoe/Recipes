import type { Request } from "express";

export type RecipeTypes = {
  title: string;
  content: string;
  ingredients: string[];
  authorId: string;
  imagePath?: string; //Express.Multer.File;
};

export type UpdateRecipeTypes = {
  title: string;
  content: string;
  ingredients: string[];
  imagePath?: string; //Express.Multer.File;
};
export type UserStatusTypes = "BANNED" | "ACTIVE";

export interface CustomRequest extends Request {
  userId?: string;
}
