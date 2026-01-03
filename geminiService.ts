
import { GoogleGenAI, Type } from "@google/genai";
import { CityInfo } from "./types";

// Helper to clean AI response text that might contain markdown wrappers
const cleanJson = (text: string): string => {
  return text.replace(/```json/g, '').replace(/```/g, '').trim();
};

/**
 * Simulates a high-fidelity lookup in a Tourism Dataset (e.g. Kaggle)
 */
export const searchCityInfo = async (cityName: string): Promise<CityInfo | null> => {
  // Always use process.env.API_KEY directly when initializing the GoogleGenAI client instance.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `ACT AS A DATA ANALYST using a Kaggle Tourism Dataset. 
      Analyze the destination or route: "${cityName}". 
      If it's a route, focus on the primary destination hubs.
      Provide detailed travel metadata including popularity (1-10) and cost (1-5).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            country: { type: Type.STRING },
            popularity: { type: Type.NUMBER },
            costIndex: { type: Type.NUMBER },
            description: { type: Type.STRING },
            topActivities: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["name", "country", "popularity", "costIndex", "description", "topActivities"]
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(cleanJson(text));
  } catch (error) {
    console.error("Error searching city info:", error);
    return null;
  }
};

/**
 * Generates a category-filtered itinerary based on tourism area datasets.
 */
export const getRecommendedActivities = async (cityName: string, interests: string[]): Promise<any[]> => {
  // Always use process.env.API_KEY directly when initializing the GoogleGenAI client instance.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const prompt = `QUERY DATASET: Tourism_Areas_v4.csv (Kaggle). 
    LOCATION: ${cityName}. 
    USER INTEREST FILTERS: ${interests.join(", ")}.
    
    Return a list of 4-5 landmarks or activities that are verified in the dataset.
    Include estimated time and cost for each activity.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              category: { type: Type.STRING, description: "Transport, Stay, Activity, Meal, or Other" },
              cost: { type: Type.NUMBER },
              duration: { type: Type.STRING },
              startTime: { type: Type.STRING },
              description: { type: Type.STRING }
            },
            required: ["title", "category", "cost", "duration", "startTime", "description"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(cleanJson(text));
  } catch (error) {
    console.error("Error getting activities:", error);
    return [];
  }
};
