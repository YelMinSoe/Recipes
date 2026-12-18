import express from "express";

// Local imports
import { authMiddleware } from "../middlewares/authMiddleware";
import Routes from "./api";
import adminRoutes from "./api/admin";
import { authorise } from "../middlewares/authorise";

const router = express.Router();

router.use(
  "/api/users/admin",
  authMiddleware,
  authorise(true, ["ADMIN"]),
  adminRoutes,
);
router.use("/api/users", authMiddleware, Routes);
// router.use("/api/users", authMiddleware, Routes);
// router.use("/api/users", authMiddleware, Routes);

export default router;
