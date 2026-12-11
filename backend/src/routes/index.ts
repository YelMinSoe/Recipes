import express from "express";
import { auth } from "../lib/auth";

const router = express.Router();

router.use("api/users/recipes");
