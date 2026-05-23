import express from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes.js";

import uploadRoutes from "./routes/upload.routes.js";

import tripRoutes from "./routes/trip.routes.js";

import errorMiddleware from "./middleware/error.middleware.js";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", process.env.CLIENT_URL],
    credentials: true,
  }),
);
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "TripMind AI API Running",
  });
});

app.use("/api/auth", authRoutes);

app.use("/api/upload", uploadRoutes);

app.use("/api/trips", tripRoutes);

app.use(errorMiddleware);

export default app;
