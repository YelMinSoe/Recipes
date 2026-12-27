import express from "express";
import { AdminUserControllers } from "../../../controllers/admin/users";
import { PostControllers } from "../../../controllers/admin/posts";
import { CategoryControllers } from "../../../controllers/admin/category";

const router = express.Router();

// users
router.get("/get-all-users", ...AdminUserControllers.getUserList);
router.patch("/modify-user", ...AdminUserControllers.modifyUserByAdmin);

// posts
router.get("/get-all-posts", ...PostControllers.allPostList);
router.post("/modify-post", ...PostControllers.modifyStatus);

// categories
router.get("/category/edit", ...CategoryControllers.edit);
router.post("/category/build", ...CategoryControllers.build);
router.patch("/category/modify", ...CategoryControllers.modify);
router.delete("/category/drop", ...CategoryControllers.drop);

export default router;
