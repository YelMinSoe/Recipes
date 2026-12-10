import express from "express";
import { toNodeHandler } from "better-auth/node";

// Local imports
import { auth } from "./lib/auth";

export const app = express();

// Better-Auth
app.all("/api/auth/*splat", toNodeHandler(auth));

// Middlewares
app.use(express.json());
