import express from "express";
import { RecipeControllers } from "../../controllers/recipe";
import { upload } from "../../middlewares/upload";
import { PostOnSaveControllers } from "../../controllers/postOnSave";

const router = express.Router();

// Recipes
router.post(
  "/create",
  upload.single("image"),
  ...RecipeControllers.createRecipe,
);
router.get("/:id", ...RecipeControllers.getPost);
router.get("", ...RecipeControllers.getPostList);

router.patch(
  "/modify",
  upload.single("image"),
  ...RecipeControllers.updatePost,
);
router.delete("/drop", ...RecipeControllers.deletePost);

// Post on save
router.post("/save", ...PostOnSaveControllers.savePost);
router.delete("/unsave", ...PostOnSaveControllers.unsavePost);

export default router;
