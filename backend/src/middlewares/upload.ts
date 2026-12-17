import multer, { FileFilterCallback, Multer } from "multer";
import crypto from "crypto";
import type { Request } from "express";
import { errorResponse } from "../utils/errorResponse";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "upload/images");
  },
  filename: (req, file, cb) => {
    const ext = file.mimetype.split("/")[1];
    crypto.randomBytes(16, (err, raw) => {
      if (err) return cb(err, "");
      cb(null, file.fieldname + "-" + raw.toString("hex") + `.${ext}`);
    });
  },
});
const fileFilter = (
  req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback,
) => {
  const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
  if (ALLOWED_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(errorResponse(400, "ONLY JPEG, PNG, WEBP OR JPG ARE ALLOWED"), false);
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 1024 * 1024 * 5 },
});
