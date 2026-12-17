import type { Request, Response, NextFunction } from "express";

import { AdminUserServices } from "../../services/admin/users";
import { CustomRequest } from "../../types";
import { modifyUserValidator } from "../../middlewares/validations/rules";
import { validate } from "../../middlewares/validations/validate";

export const AdminUserControllers = {
  getAllUsers: async (req: Request, res: Response, next: NextFunction) => {
    const users = await AdminUserServices.getAllUser();
    res.status(200).json({ message: "All users", users });
  },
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
