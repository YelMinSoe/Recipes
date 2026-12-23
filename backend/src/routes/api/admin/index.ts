import express from "express";
import { AdminUserControllers } from "../../../controllers/admin/users";
import { PostControllers } from "../../../controllers/admin/posts";

const router = express.Router();

router.get("/get-all-users", ...AdminUserControllers.getUserList);
router.patch("/modify-user", ...AdminUserControllers.modifyUserByAdmin);

// posts
router.get("/get-all-posts", ...PostControllers.allPostList);
router.post("/modify-post", ...PostControllers.modifyStatus);

export default router;
