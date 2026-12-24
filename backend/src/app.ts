import express from "express";
import type { Request, Response, NextFunction } from "express";
import { toNodeHandler } from "better-auth/node";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";

// Local imports
import { auth } from "./lib/auth";
import routes from "./routes";

export const app = express();

app // before read data request
  .use(cors({ origin: process.env.CLIENT_URL, credentials: true }))
  .use(helmet())
  .use(morgan("dev"));

// Better-Auth
app.all("/api/auth/*splat", toNodeHandler(auth));

// Middlewares
app.use(express.json()).use(express.urlencoded({ extended: true }));

//Using Ejs
app.set("views", "./src/views");
app.set("view engine", "ejs");

// Statics
app.use(express.static("upload"));

// Routes
app.use(routes);

// Global error handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";
  return res.status(status).json({ message });
});
