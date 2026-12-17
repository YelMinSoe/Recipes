import express from "express";
import { AdminUserControllers } from "../../../controllers/admin/users";

const router = express.Router();

router.get("/get-all-users", AdminUserControllers.getAllUsers);
router.patch("/modify-user", ...AdminUserControllers.modifyUserByAdmin);

export default router;
