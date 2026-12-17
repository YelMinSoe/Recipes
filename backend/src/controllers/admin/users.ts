import type { Request, Response, NextFunction } from "express";

import { UserServices } from "../../services/admin/users";

export const UserControllers = {
  getAllUsers: async (req: Request, res: Response, next: NextFunction) => {
    const users = await UserServices.getAllUser();
    res.status(200).json({ message: "All users", users });
  },
};
