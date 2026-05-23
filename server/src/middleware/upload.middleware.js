import multer from "multer";
import path from "path";
import fs from "fs";

import ApiError from "../utils/ApiError.js";

const createDirectoryIfNotExists = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

createDirectoryIfNotExists("uploads/pdfs");
createDirectoryIfNotExists("uploads/images");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const isPdf = file.mimetype === "application/pdf";

    if (isPdf) {
      cb(null, "uploads/pdfs");
    } else {
      cb(null, "uploads/images");
    }
  },

  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = [
    "application/pdf",
    "image/png",
    "image/jpeg",
    "image/jpg",
  ];

  if (!allowedMimeTypes.includes(file.mimetype)) {
    return cb(
      new ApiError(400, "Only PDF, PNG, JPG, and JPEG files are allowed"),
      false,
    );
  }

  cb(null, true);
};

const upload = multer({
  storage,

  fileFilter,

  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

export default upload;
