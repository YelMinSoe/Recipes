// Local imports

import { equal } from "node:assert";
import { prisma, prismaExt } from "../lib/prisma";
import { RecipeTypes, UpdateRecipeTypes } from "../types";
import { errorResponse } from "../utils/errorResponse";
import { PostOnLike } from "../../generated/prisma/browser";

export const RecipeRepos = {
  buildRecipe: async (recipeData: RecipeTypes) => {
    const { imagePath, status = "PENDING", ...rest } = recipeData;
    if (!imagePath) {
      throw errorResponse(400, "Image is required");
    }
    return await prisma.post.create({
      data: {
        ...rest,
        status,
        image: { create: { path: imagePath } },
      },
    });
  },
  getPostList: async (
    userId: string,
    limit: number,
    searchQuery: string,
    lastCursor?: string,
  ) => {
    return await prismaExt.post.findMany({
      take: limit + 1,
      skip: lastCursor ? 1 : 0,
      cursor: lastCursor ? { id: lastCursor } : undefined,
      where: searchQuery
        ? {
            title: { contains: searchQuery, mode: "insensitive" },
            status: "PUBLISH",
          }
        : { status: "PUBLISH" },
      select: {
        id: true,
        title: true,
        content: true,
        ingredients: true,
        _count: {
          select: {
            likedBy: true,
          },
        },
        image: {
          select: { path: true },
        },
        savedBy: {
          where: { userId },
          select: { userId: true },
        },
        likedBy: {
          where: { userId },
          select: {
            userId: true,
          },
        },
        updatedAt: true,
      },
      orderBy: { createdAt: "desc" },
    });
  },
  getPost: async (id: string, userId: string) => {
    return await prismaExt.post.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
        content: true,
        _count: {
          select: {
            likedBy: true,
          },
        },
        ingredients: true,
        author: {
          select: {
            id: true,
            name: true,
          },
        },
        updatedAt: true,
        image: {
          select: {
            path: true,
          },
        },
        savedBy: {
          where: { userId },
          select: {
            userId: true,
          },
        },
        likedBy: {
          where: { userId },
          select: {
            userId: true,
          },
        },
      },
    });
  },
  findRecipeById: async (id: string) => {
    return await prisma.post.findUnique({
      where: { id },
      include: { image: true },
    });
  },
  updateRecipe: async (id: string, recipeData: UpdateRecipeTypes) => {
    const { imagePath, ...rest } = recipeData;

    return await prisma.post.update({
      where: { id },
      data: {
        ...rest,
        ...(imagePath && { image: { update: { path: imagePath } } }), // two objects -> one object
      },
      omit: { authorId: true },
    });
  },
  deleteRecipe: async (id: string) => {
    return await prisma.post.delete({
      where: { id },
    });
  },
  getBuiltPostList: async (
    authorId: string,
    limit: number,
    lastCursor: string,
  ) => {
    return prisma.post.findMany({
      take: limit + 1,
      skip: lastCursor ? 1 : 0,
      cursor: lastCursor ? { id: lastCursor } : undefined,
      where: { authorId },
      select: {
        id: true,
        title: true,
        status: true,
        updatedAt: true,
        image: { select: { path: true } },
      },
    });
  },
  // saveDraft: async (recipeData: RecipeTypes) => {
  //   const { imagePath, ...rest } = recipeData;
  //   if (!imagePath) {
  //     throw errorResponse(400, "Image is required");
  //   }
  //   return await prisma.post.create({
  //     data: {
  //       ...rest,
  //       status: "DRAFT",
  //       image: { create: { path: imagePath } },
  //     },
  //   });
  // },
};
