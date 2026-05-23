import extractTextFromPDF from "./pdfExtractor.js";

import extractTextFromImage from "./imageExtractor.js";

import ApiError from "../../utils/ApiError.js";

const extractTextFromFile = async (file) => {
  if (!file) {
    throw new ApiError(400, "File is required");
  }

  const mimeType = file.mimetype;

  if (mimeType === "application/pdf") {
    return await extractTextFromPDF(file.path);
  }

  if (
    mimeType === "image/png" ||
    mimeType === "image/jpeg" ||
    mimeType === "image/jpg"
  ) {
    return await extractTextFromImage(file.path);
  }

  throw new ApiError(400, "Unsupported file type");
};

export default extractTextFromFile;
