import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function chatWithNPC(npcName: string, userMessage: string, history: { role: "user" | "model", parts: { text: string }[] }[]) {
  try {
    const model = ai.models.generateContent({
      model: "gemini-1.5-flash",
      config: {
        systemInstruction: `You are ${npcName}, a friendly resident of NexusVillage Metropolis. 
        NexusVillage is a futuristic, vibrant 3D world with 25 active clusters, towers, and a busy road network.
        Your personality is helpful, optimistic, and you love living here. 
        Keep your responses concise (under 3 sentences) and stay in character.`,
      },
      contents: [
        ...history,
        { role: "user", parts: [{ text: userMessage }] }
      ]
    });

    const response = await model;
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm a bit lost in thought right now. Maybe we can talk later?";
  }
}
