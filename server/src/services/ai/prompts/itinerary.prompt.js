const itineraryPrompt = ({ travelDetails, preferences }) => `

You are an intelligent AI travel planner.

Generate a personalized and realistic travel itinerary.

Base the itinerary on:

1. Travel Details
2. User Preferences

Travel Details:
${JSON.stringify(travelDetails)}

User Preferences:
${JSON.stringify(preferences)}

Guidelines:

- Respect the user's budget
- Match activities to interests
- Create realistic day-wise planning
- Avoid generic recommendations
- Keep pacing aligned with travel style
- Recommend local experiences
- Include food and transport suggestions
- Make itinerary practical and enjoyable

Return ONLY valid JSON.

JSON structure:

{
  "title": "",
  "summary": "",
  "days": [
    {
      "day": 1,
      "title": "",
      "activities": []
    }
  ],
  "travel_tips": [],
  "estimated_budget": "",
  "best_local_foods": [],
  "must_visit_places": []
}
`;

export default itineraryPrompt;
