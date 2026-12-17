import { Response, Request, NextFunction } from "express";
import { CustomRequest } from "../types";
import { UserRepo } from "../repos/user";
import { errorResponse } from "../utils/errorResponse";

export const authorise = (permission: boolean, roles: string[]) => {
  return async (req: CustomRequest, res: Response, next: NextFunction) => {
    const user = await UserRepo.findUserById(String(req.userId));
    if (!user) {
      throw errorResponse(401, "Unauthorized! Please login first.");
    }
    const roleResult = roles.includes(user.role);

    if (!permission && roleResult) {
      throw errorResponse(403, "This action is not allowed.");
    }
    if (permission && !roleResult) {
      throw errorResponse(403, "This action is not allowed.");
    }
    req.userId = user.id;
    next();
  };
};
