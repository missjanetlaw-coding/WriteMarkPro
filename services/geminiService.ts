
import { GoogleGenAI, Type } from "@google/genai";
import { GradingResult } from "../types";
import { SYSTEM_INSTRUCTION } from "../constants";

export const analyzeStudentWork = async (
  input: string, 
  isImage: boolean
): Promise<GradingResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const contents = isImage 
    ? {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: input.split(',')[1] } },
          { text: "Analyze this student writing based on the standardized rubric and the specific feedback format requested." }
        ]
      }
    : "Analyze this student writing based on the standardized rubric: \n\n" + input;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: contents,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overallScore: { type: Type.NUMBER, description: "Holistic score out of 4" },
          overallLabel: { type: Type.STRING, description: "e.g., Good, Proficient" },
          wordChoice: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.INTEGER },
              analysis: { type: Type.STRING }
            },
            required: ["score", "analysis"]
          },
          creativeExpression: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.INTEGER },
              analysis: { type: Type.STRING }
            },
            required: ["score", "analysis"]
          },
          summary: { type: Type.STRING },
          reportCardSnippet: { type: Type.STRING }
        },
        required: ["overallScore", "overallLabel", "wordChoice", "creativeExpression", "summary", "reportCardSnippet"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  return JSON.parse(text) as GradingResult;
};
