import type { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";
import { errorResponse } from "../../utils/errorResponse";

export const validate = () => {
  return (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req).array({ onlyFirstError: true });
    if (errors.length > 0) {
      const message = errors[0].msg;
      errorResponse(400, message);
    }
    next();
  };
};
