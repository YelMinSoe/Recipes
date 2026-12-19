import fs from "node:fs/promises";
import type { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";

import { errorResponse } from "../../utils/errorResponse";

export const validate = () => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req).array({ onlyFirstError: true });
    if (errors.length > 0) {
      console.log("run");
      if (req.file) {
        try {
          await fs.unlink(req.file.path);
        } catch (error) {
          console.log(error);
        }
      }
      throw errorResponse(400, errors[0].msg);
    }
    next();
  };
};
