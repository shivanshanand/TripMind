import express from "express";

import protect from "../middleware/auth.middleware.js";

import upload from "../middleware/upload.middleware.js";

import { uploadFile } from "../controllers/upload.controller.js";

const router = express.Router();

router.post("/", protect, upload.single("document"), uploadFile);

export default router;
