import express from "express";
import { RecipeControllers } from "../../controllers/recipe";
import { upload } from "../../middlewares/upload";
import { PostOnSaveControllers } from "../../controllers/postOnSave";
import { ProfileControllers } from "../../controllers/profile";
import { PostOnLikeControllers } from "../../controllers/postOnLike";

const router = express.Router();

// Recipes
router.get("/recipes", ...RecipeControllers.getPostList);
router.get("/recipes/built-post-list", ...RecipeControllers.getBuiltPostList);
router.get("/recipes/:id", ...RecipeControllers.getPost);
router.post(
  "/recipes/create",
  upload.single("image"),
  ...RecipeControllers.createRecipe,
);
router.patch(
  "/recipes/modify",
  upload.single("image"),
  ...RecipeControllers.updatePost,
);
router.delete("/recipes/drop", ...RecipeControllers.deletePost);

// Post on save
router.get("/post-save/get-posts-list", PostOnSaveControllers.getSavedPostList);
router.post("/post-save/save", ...PostOnSaveControllers.savePost);
router.delete("/post-save/unsave", ...PostOnSaveControllers.unsavePost);

// Post on like
router.get("/post-like/liked-post", PostOnLikeControllers.getLikedPost);
router.post("/post-like/total-like", PostOnLikeControllers.totalLike);
router.post("/post-like/like", ...PostOnLikeControllers.like);
router.delete("/post-like/unlike", ...PostOnLikeControllers.unlike);

// Profile
router.get("/profile", ...ProfileControllers.getByUserId);
router.post("/profile/build", ...ProfileControllers.build);
router.patch("/profile/modify", ...ProfileControllers.modify);
router.delete("/profile/drop", ...ProfileControllers.drop);

export default router;
