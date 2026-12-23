import type { Request, Response, NextFunction } from "express";

import { AdminUserServices } from "../../services/admin/users";
import { CustomRequest } from "../../types";
import {
  getUserListValidator,
  modifyUserValidator,
} from "../../middlewares/validations/rules";
import { validate } from "../../middlewares/validations/validate";

export const AdminUserControllers = {
  getUserList: [
    getUserListValidator,
    validate(),
    async (req: CustomRequest, res: Response, next: NextFunction) => {
      const limit = req.query.limit || 10;
      const lastCursor = req.query.cursor;
      const searchQuery = req.query.searchQuery;
      const userId = String(req.userId);
      const { users, hasNextPage, newCursor } =
        await AdminUserServices.getUserList(
          +limit,
          lastCursor ? String(lastCursor) : "",
          searchQuery ? String(searchQuery) : "",
          String(userId),
        );

      res.status(200).json({
        message:
          users.length > 0 ? "All users" : "No user found with this searching.",
        users,
        hasNextPage,
        newCursor,
      });
    },
  ],
  modifyUserByAdmin: [
    modifyUserValidator,
    validate(),
    async (req: CustomRequest, res: Response, next: NextFunction) => {
      const { userId } = req.body;
      const { status } = req.body;

      await AdminUserServices.modifyUserByAdmin(userId, status);
      res.status(201).json({ message: `Modified user to ${status}.` });
    },
  ],
};
