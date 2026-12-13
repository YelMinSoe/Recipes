import type { Request } from "express";

export type RecipeTypes = {
  title: string;
  content: string;
  ingredients: string[];
  authorId: string;
  //   image: string;
};

export interface CustomRequest extends Request {
  userId?: string;
}
