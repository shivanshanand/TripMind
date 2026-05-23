import Trip from "../models/trip.model.js";

import asyncHandler from "../utils/asyncHandler.js";

import ApiResponse from "../utils/ApiResponse.js";

import ApiError from "../utils/ApiError.js";

import generateItinerary from "../services/ai/generateItinerary.js";

export const generateTripItinerary = asyncHandler(async (req, res) => {
  const trip = await Trip.findById(req.params.id);

  if (!trip) {
    throw new ApiError(404, "Trip not found");
  }

  if (trip.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Unauthorized access");
  }

  trip.preferences = req.body;

  const itinerary = await generateItinerary({
    travelDetails: trip.structuredData,

    preferences: trip.preferences,
  });

  trip.itinerary = itinerary;

  trip.status = "completed";

  await trip.save();

  res
    .status(200)
    .json(new ApiResponse(200, "Itinerary generated successfully", trip));
});

export const getUserTrips = asyncHandler(async (req, res) => {
  const trips = await Trip.find({
    user: req.user._id,
  }).sort({
    createdAt: -1,
  });

  res
    .status(200)
    .json(new ApiResponse(200, "Trips fetched successfully", trips));
});

export const getSingleTrip = asyncHandler(async (req, res) => {
  const trip = await Trip.findById(req.params.id);

  if (!trip) {
    throw new ApiError(404, "Trip not found");
  }

  if (trip.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Unauthorized access");
  }

  res.status(200).json(new ApiResponse(200, "Trip fetched successfully", trip));
});

export const getSharedTrip = asyncHandler(async (req, res) => {
  const trip = await Trip.findOne({
    shareId: req.params.shareId,
  });

  if (!trip) {
    throw new ApiError(404, "Shared trip not found");
  }

  res.status(200).json(new ApiResponse(200, "Shared itinerary fetched", trip));
});
