import express from "express";

import protect from "../middleware/auth.middleware.js";

import {
  generateTripItinerary,
  getUserTrips,
  getSingleTrip,
  getSharedTrip,
} from "../controllers/trip.controller.js";

const router = express.Router();

router.get("/", protect, getUserTrips);

router.get("/share/:shareId", getSharedTrip);

router.get("/:id", protect, getSingleTrip);

router.post("/:id/generate", protect, generateTripItinerary);


export default router;
