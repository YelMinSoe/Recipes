import type { Response } from "express";

import { CustomRequest } from "../types";
import { ProfileServices } from "../services/profile";
import { builProfileValidator } from "../middlewares/validations/rules";
import { validate } from "../middlewares/validations/validate";

export const ProfileControllers = {
  build: [
    builProfileValidator,
    validate(),
    async (req: CustomRequest, res: Response) => {
      const userId = String(req.userId);
      const { displayName, gender } = req.body;
      const profile = await ProfileServices.build(userId, displayName, gender);
      res
        .status(201)
        .json({ message: "Created profile successfully.", profile });
    },
  ],
};
