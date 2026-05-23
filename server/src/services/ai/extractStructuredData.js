import groq from "./groq.service.js";

import extractionPrompt from "./prompts/extraction.prompt.js";

const extractStructuredData = async (rawText) => {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    messages: [
      {
        role: "user",
        content: extractionPrompt(rawText),
      },
    ],

    temperature: 0.2,
  });

  let response = completion.choices[0].message.content;

  response = response
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(response);
};

export default extractStructuredData;
