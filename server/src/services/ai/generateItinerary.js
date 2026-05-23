import groq from "./groq.service.js";

import itineraryPrompt from "./prompts/itinerary.prompt.js";

import ApiError from "../../utils/ApiError.js";

const generateItinerary = async (itineraryData) => {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    messages: [
      {
        role: "user",
        content: itineraryPrompt(itineraryData),
      },
    ],

    temperature: 0.7,
  });

  let response = completion.choices[0].message.content;

  response = response
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  try {
    return JSON.parse(response);
  } catch {
    throw new ApiError(500, "AI itinerary parsing failed");
  }
};

export default generateItinerary;
