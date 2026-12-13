import express from "express";
import { RecipeControllers } from "../../controllers/recipe";

const router = express.Router();

// Recipes
router.post("/create", ...RecipeControllers.createRecipe);

export default router;
