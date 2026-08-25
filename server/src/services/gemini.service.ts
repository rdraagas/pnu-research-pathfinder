import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not configured");
}

const ai = new GoogleGenAI({
  apiKey,
});

export async function analyzeResearchTopic(topic: string) {
  const prompt = `
You are an academic research assistant helping university students
develop better literature review search strategies.

Analyze this research topic:

"${topic}"

Return a JSON object with exactly these fields:

{
  "researchQuestion": "string",
  "improvedResearchQuestions": [
    "string",
    "string",
    "string"
  ],
  "concepts": [
    {
      "name": "string",
      "keywords": ["string"],
      "synonyms": ["string"]
    }
  ],
  "booleanQuery": "string",
  "searchTips": ["string", "string", "string"],
  "refinement": {
    "tooManyResults": [
      "string",
      "string",
      "string"
    ],
    "tooFewResults": [
      "string",
      "string",
      "string"
    ]
  }
}

Important:
- Focus on helping the student SEARCH for literature.
- Do not invent academic sources.
- Do not provide fake citations.
- Keep the recommendations practical for an undergraduate/graduate student.
- Generate three improved research questions that are specific,
  researchable, and appropriate for academic research.
- For "tooManyResults", explain practical ways to narrow the search.
- For "tooFewResults", explain practical ways to broaden the search.
- Keep search refinement recommendations actionable.
- Return valid JSON only.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  if (!response.text) {
    throw new Error("Gemini returned an empty response");
  }

  return JSON.parse(response.text);
}