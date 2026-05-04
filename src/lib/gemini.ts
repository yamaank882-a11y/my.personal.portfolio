import { GoogleGenAI } from "@google/genai";

console.log("API KEY:", import.meta.env.VITE_GEMINI_API_KEY);

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export const chatSession = ai.chats.create({
  model: "gemini-1.5-flash-latest",
  config: {
    systemInstruction: "You are a helpful AI assistant for Bahadar portfolio."
  }
});

export async function sendMessage(message: string) {
  try {
    const response = await chatSession.sendMessage({
      message
    });

    return response.text;
  } catch (error) {
    console.error(error);
    return "Error connecting to AI";
  }
}


