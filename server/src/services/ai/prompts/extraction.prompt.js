const extractionPrompt = (rawText) => `
You are an AI travel document parser.

Extract structured travel booking information
from the provided OCR text.

Return ONLY valid JSON.

If any field is missing, return null.

Required JSON structure:

{
  "passenger_name": "",
  "flight_number": "",
  "departure_city": "",
  "arrival_city": "",
  "departure_date": "",
  "departure_time": "",
  "seat_number": "",
  "hotel_name": "",
  "hotel_checkin": "",
  "hotel_checkout": ""
}

OCR TEXT:
${rawText}
`;

export default extractionPrompt;
