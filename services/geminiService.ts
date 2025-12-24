
import { GoogleGenAI } from "@google/genai";

// Always use the API key exclusively from process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getArchitecturalAdvice(userQuery: string): Promise<string> {
  try {
    // Using gemini-3-pro-preview for advanced reasoning tasks such as architectural consulting.
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: userQuery,
      config: {
        systemInstruction: "You are an elite architectural consultant for CreateX Architects. Be professional, inspiring, and concise. Offer advice on design trends, sustainable materials, and construction feasibility. If asked about CreateX, speak highly of our commitment to excellence and innovation.",
        temperature: 0.7,
      },
    });
    // Access the .text property directly from GenerateContentResponse.
    return response.text || "I apologize, I'm having trouble processing that right now. How else can I assist you with your design journey?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently unavailable to provide deep architectural insights. Please contact our main office for expert consultation.";
  }
}
