import express from "express";

// Local imports
import { authMiddleware } from "../middlewares/authMiddleware";
import recipesRoutes from "./api";

const router = express.Router();

router.use("/api/users/recipes", authMiddleware, recipesRoutes);

export default router;
