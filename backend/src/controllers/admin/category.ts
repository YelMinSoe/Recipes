import type { Response } from "express";

// Local imports
import { CustomRequest } from "../../types";
import { CategoryServices } from "../../services/admin/category";
import { CategoryRules } from "../../middlewares/validations/rules";
import { validate } from "../../middlewares/validations/validate";

export const CategoryControllers = {
  build: [
    CategoryRules.build,
    validate(),
    async (req: CustomRequest, res: Response) => {
      const userId = String(req.userId);
      const { name } = req.body;

      const category = await CategoryServices.build(userId, name);
      res.status(201).json({ message: "Success", category });
    },
  ],
  edit: [
    CategoryRules.edit,
    validate(),
    async (req: CustomRequest, res: Response) => {
      const userId = String(req.userId);
      const { categoryId } = req.body;
      const { category } = await CategoryServices.edit(userId, categoryId);
      console.log(category);
      res.status(200).json({ message: "Success", category });
    },
  ],
  modify: [
    CategoryRules.modify,
    validate(),
    async (req: CustomRequest, res: Response) => {
      const userId = String(req.userId);
      const { categoryId, name } = req.body;

      await CategoryServices.modify(userId, categoryId, name);
      res.status(200).json({ message: "Updated successfully" });
    },
  ],
  drop: [
    CategoryRules.drop,
    validate(),
    async (req: CustomRequest, res: Response) => {
      const userId = String(req.userId);
      const { categoryId } = req.body;

      await CategoryServices.drop(userId, categoryId);
      res.status(200).json({ message: "Deleted successfully" });
    },
  ],
};
