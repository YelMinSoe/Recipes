import express from "express";
import { RecipeControllers } from "../../controllers/recipe";
import { upload } from "../../middlewares/upload";

const router = express.Router();

// Recipes
router.post(
  "/create",
  upload.single("image"),
  ...RecipeControllers.createRecipe,
);

export default router;
