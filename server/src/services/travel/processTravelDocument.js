import { nanoid } from "nanoid";

import extractTextFromFile from "../extraction/extractTextFromFile.js";

import extractStructuredData from "../ai/extractStructuredData.js";

import Trip from "../../models/trip.model.js";

const processTravelDocument = async ({ file, userId }) => {
  const extractedText = await extractTextFromFile(file);

  const structuredData = await extractStructuredData(extractedText);

  const missingFields = [];

  Object.entries(structuredData).forEach(([key, value]) => {
    if (!value) {
      missingFields.push(key);
    }
  });

  const trip = await Trip.create({
    user: userId,

    uploadedFile: {
      originalName: file.originalname,
      fileName: file.filename,
      filePath: file.path,
      fileType: file.mimetype,
    },

    extractedText,

    structuredData,

    shareId: nanoid(10),

    status: "draft",
  });

  return {
    trip,
    missingFields,
  };
};

export default processTravelDocument;
