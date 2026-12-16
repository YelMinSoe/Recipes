import express from "express";
import type { Request, Response, NextFunction } from "express";
import { toNodeHandler } from "better-auth/node";
import morgan from "morgan";

// Local imports
import { auth } from "./lib/auth";
import routes from "./routes";

export const app = express();

// Better-Auth
app.all("/api/auth/*splat", toNodeHandler(auth));

//Using Ejs
app.set("views", "./src/views");
app.set("view engine", "ejs");

// Statics
app.use(express.static("upload"));

// Middlewares
app.use(express.json()).use(morgan("dev"));

// Routes
app.use(routes);

// Global error handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";
  return res.status(status).json({ message });
});
