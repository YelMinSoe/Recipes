import express from "express";
import { UserControllers } from "../../../controllers/admin/users";

const router = express.Router();

router.get("/get-all-users", UserControllers.getAllUsers);

export default router;
