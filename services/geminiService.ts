import { GoogleGenAI, Type } from "@google/genai";
import { UserInput, FeeResult } from "../types";
import { SYSTEM_PROMPT_TEMPLATE } from "../constants";

// Helper to replace placeholders in the prompt
const createPrompt = (input: UserInput): string => {
  return SYSTEM_PROMPT_TEMPLATE
    .replace('<DEGREE_LEVEL>', input.degreeLevel)
    .replace('<UNIVERSITY_NAME>', input.universityName)
    .replace('<RESIDENCY>', input.residency)
    .replace('<PROGRAM_NAME>', input.programName)
    .replace('<MAJOR>', input.major || "N/A")
    .replace('<MINOR>', input.minor || "N/A")
    .replace('<TERM>', input.term)
    .replace('<YEAR>', input.year)
    .replace('<STUDY_MODE>', input.studyMode);
};

export const fetchCollegeFees = async (input: UserInput): Promise<FeeResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Construct the specific prompt for this request
  const filledSystemPrompt = createPrompt(input);
  
  const prompt = `
    Please research the official fee structure for: ${input.universityName}.
    Degree: ${input.degreeLevel}
    Residency: ${input.residency}
    Program: ${input.programName}
    Term: ${input.term}
    Academic Year: ${input.year}
    Mode: ${input.studyMode}
    
    SEARCH INSTRUCTION: Limit your search primarily to site:.edu domains or the official university website. Do not use third-party aggregators.
    
    Ensure you correct the university name and provide a granular breakdown (Housing, Food, Books, Other). 
    If Study Mode is Online, adjust housing/food costs to 0 or N/A unless specified by the university as a distance learning fee.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: filledSystemPrompt,
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            officialName: { type: Type.STRING, description: "The corrected full official name of the university" },
            tuition: { type: Type.NUMBER, description: "Base tuition cost" },
            mandatoryFees: { type: Type.NUMBER, description: "Required student fees and program specific fees" },
            housing: { type: Type.NUMBER, description: "Cost of room/dorm" },
            food: { type: Type.NUMBER, description: "Cost of board/meal plans" },
            books: { type: Type.NUMBER, description: "Estimated cost for books and supplies" },
            other: { type: Type.NUMBER, description: "Personal expenses and transportation" },
            totalAnnualCost: { type: Type.NUMBER, description: "Sum of all costs" },
            currency: { type: Type.STRING, description: "Currency code, usually USD" },
            breakdown: { type: Type.STRING, description: "A detailed text summary of the fees and conditions" },
          },
          required: ["officialName", "tuition", "mandatoryFees", "housing", "food", "books", "other", "totalAnnualCost", "currency", "breakdown"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const data = JSON.parse(text);

    // Extract grounding sources if available
    const sources: string[] = [];
    if (response.candidates?.[0]?.groundingMetadata?.groundingChunks) {
      response.candidates[0].groundingMetadata.groundingChunks.forEach((chunk) => {
        if (chunk.web?.uri) {
          sources.push(chunk.web.uri);
        }
      });
    }

    return {
      inputId: input.id,
      officialName: data.officialName || input.universityName,
      tuition: data.tuition || 0,
      mandatoryFees: data.mandatoryFees || 0,
      housing: data.housing || 0,
      food: data.food || 0,
      books: data.books || 0,
      other: data.other || 0,
      totalAnnualCost: data.totalAnnualCost || 0,
      currency: data.currency || "USD",
      breakdown: data.breakdown || "No breakdown available.",
      sources: Array.from(new Set(sources)), // Remove duplicates
      lastUpdated: new Date().toLocaleDateString(),
    };

  } catch (error) {
    console.error("Error fetching fees:", error);
    throw error;
  }
};