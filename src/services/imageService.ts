import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateAppImages() {
  const prompts = [
    "A professional industrial drone inspecting a large concrete bridge infrastructure, high-tech, cinematic lighting, blue sky background.",
    "A disaster response scene with emergency vehicles and a drone flying overhead mapping the area, aerial view, professional, high-resolution.",
    "A high-tech 3D LiDAR point cloud visualization of a city block, glowing neon lines, professional data analytics interface.",
    "A professional team of UAS operators in tactical gear with high-end drone equipment in a field, veteran-owned business aesthetic, professional, sunrise lighting."
  ];

  const imageUrls = [];

  for (const prompt of prompts) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: prompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: "16:9",
          },
        },
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          imageUrls.push(`data:image/png;base64,${part.inlineData.data}`);
        }
      }
    } catch (error) {
      console.error("Error generating image:", error);
      // Fallback to picsum if generation fails
      imageUrls.push(`https://picsum.photos/seed/${encodeURIComponent(prompt)}/1280/720`);
    }
  }

  return imageUrls;
}
