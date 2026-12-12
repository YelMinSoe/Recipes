import type { Request, Response, NextFunction } from "express";
import { fromNodeHeaders } from "better-auth/node";

// Local imports
import { auth } from "../lib/auth";
import { errorResponse } from "../utils/errorResponse";
// Types
interface CustomRequest extends Request {
  userId?: string;
}
export const authMiddleware = async (
  req: CustomRequest,
  res: Response,
  next: NextFunction,
) => {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });
  if (!session) {
    errorResponse(401, "Unauthorized! Please login first.");
  }
  if (!session?.user.emailVerified) {
    errorResponse(401, "Unauthorized! Your email is not verified.");
  }
  if (session?.user.userStatus === "BANNED") {
    errorResponse(403, "Your account is Banned!");
  }
  req.userId = session!.user.id;
  next();
};
