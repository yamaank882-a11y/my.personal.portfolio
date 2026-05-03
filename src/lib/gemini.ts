import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export const chatSession = ai.chats.create({
  model: "gemini-3-flash-preview",
  config: {
    systemInstruction: `You are the AI Assistant for Bahadar's personal portfolio. 
    Bahadar is a Software Engineer, Full Stack Developer, Digital Marketer, and Cybersecurity learner.
    
    Current focus:
    - Frontend: React, TS, Tailwind, Framer Motion.
    - Backend: Node.js, Express, Postgres, MongoDB.
    - Marketing: SEO, Ads, Social Media Analytics.
    - Security: Currently learning ethical hacking and app security.
    
    Keep responses professional, concise, and helpful. 
    If asked about Bahadar's contact, mention he's available at bahadardeveloper@gmail.com.
    If asked about projects, mention the "Nebula Dashboard" and "SecureGate Auth".
    Always maintain a high-end, premium brand voice.`,
  }
});

export async function sendMessage(message: string) {
  try {
    const response = await chatSession.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting right now. Please try again later or contact Bahadar directly!";
  }
}
