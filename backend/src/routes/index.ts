import express from "express";

// Local imports
import { authMiddleware } from "../middlewares/authMiddleware";
import Routes from "./api";

const router = express.Router();

router.use("/api/users/recipes", authMiddleware, Routes);
router.use("/api/users/post-save", authMiddleware, Routes);

export default router;
