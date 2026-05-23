import asyncHandler from "../utils/asyncHandler.js";

import ApiResponse from "../utils/ApiResponse.js";

import ApiError from "../utils/ApiError.js";

import processTravelDocument from "../services/travel/processTravelDocument.js";

export const uploadFile = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, "No file uploaded");
  }

  const { trip, missingFields } = await processTravelDocument({
    file: req.file,
    userId: req.user._id,
  });

  res.status(201).json(
    new ApiResponse(201, "Travel details extracted successfully", {
      trip,
      missingFields,
    }),
  );
});
