
import { GoogleGenAI, Type } from "@google/genai";
import { AssessmentResults, StudyPlan, LearningStyleType } from "../types";

export const analyzeLearningStyle = async (results: AssessmentResults, subject: string): Promise<StudyPlan> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze a student with the following learning scores: 
    Visual: ${results.visual}, Auditory: ${results.auditory}, Reading: ${results.reading}, Kinesthetic: ${results.kinesthetic}. 
    Dominant Style: ${results.dominantStyle}. 
    Generate a 7-day study plan for the subject "${subject}" in Thai language.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          days: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.STRING },
                tasks: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["day", "tasks"]
            }
          },
          tips: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["title", "days", "tips"]
      },
      systemInstruction: "You are an expert academic advisor. Provide a practical and encouraging 7-day study plan in Thai based on the user's learning style. Ensure the language is friendly for teenagers."
    }
  });

  return JSON.parse(response.text);
};
