import type { Request } from "express";

export type RecipeTypes = {
  title: string;
  content: string;
  ingredients: string[];
  authorId: string;
  categoryId: string;
  status: "PENDING" | "PUBLISH" | "DRAFT";
  imagePath?: string; //Express.Multer.File;
};

export type UpdateRecipeTypes = {
  title: string;
  content: string;
  ingredients: string[];
  status: "PENDING" | "PUBLISH" | "DRAFT";
  imagePath?: string; //Express.Multer.File;
};
export type UserStatusTypes = "BANNED" | "ACTIVE";
export type PostStatusTypes = "BANNED" | "PUBLISH";

export interface CustomRequest extends Request {
  userId?: string;
}

export type ProfileDataTypes = {
  userId: string;
  profileId: string;
  displayName: string;
  gender: string;
};
