
import { GoogleGenAI, Type } from "@google/genai";
import { ScentRecommendation } from "../types";

export const getScentRecommendation = async (userInput: string): Promise<ScentRecommendation> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Based on this mood or memory: "${userInput}", suggest a unique artisan fragrance. Give it a luxury name, define its notes, and write a short poetic description.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          fragranceName: { type: Type.STRING },
          scentProfile: { type: Type.STRING, description: "e.g., Woody Floral, Citrus Oriental" },
          notes: {
            type: Type.OBJECT,
            properties: {
              top: { type: Type.STRING },
              heart: { type: Type.STRING },
              base: { type: Type.STRING }
            },
            required: ["top", "heart", "base"]
          },
          poeticDescription: { type: Type.STRING }
        },
        required: ["fragranceName", "scentProfile", "notes", "poeticDescription"]
      }
    }
  });

  return JSON.parse(response.text);
};
