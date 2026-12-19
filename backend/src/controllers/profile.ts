import type { Response } from "express";

import { CustomRequest } from "../types";
import { ProfileServices } from "../services/profile";
import {
  builProfileValidator,
  drop,
  getByUserId,
  modifyProfile,
} from "../middlewares/validations/rules";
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
  modify: [
    modifyProfile,
    validate(),
    async (req: CustomRequest, res: Response) => {
      const { profileId, displayName, gender } = req.body;
      const userId = String(req.userId);
      const profile = await ProfileServices.modify({
        userId,
        profileId,
        displayName,
        gender,
      });
      res
        .status(200)
        .json({ message: "Updated profile successfully.", profile });
    },
  ],
  getByUserId: [
    getByUserId,
    validate(),
    async (req: CustomRequest, res: Response) => {
      const userId = String(req.userId);
      const { profileId } = req.body;
      const { profileData, updatedAtFromNow } =
        await ProfileServices.getByUserId(userId, profileId);
      res
        .status(200)
        .json({ message: "Success", profileData, updatedAtFromNow });
    },
  ],
  drop: [
    drop,
    validate(),
    async (req: CustomRequest, res: Response) => {
      const userId = String(req.userId);
      const { profileId } = req.body;
      await ProfileServices.drop(userId, profileId);
      res.status(200).json({ message: "Deleted successfully." });
    },
  ],
};
