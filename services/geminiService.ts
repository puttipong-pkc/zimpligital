
import { GoogleGenAI, Type } from "@google/genai";

export const suggestPlaylistDetails = async (name: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest a description and 3 track names for a music playlist titled: "${name}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: { type: Type.STRING },
            suggestedTracks: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["description", "suggestedTracks"]
        }
      }
    });

    const jsonStr = response.text || "{}";
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Error:", error);
    return { description: "Failed to generate AI suggestion.", suggestedTracks: [] };
  }
};

export const getArtistDetails = async (artistName: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a short, intriguing, futuristic-style biography for the music artist: "${artistName}". Mention their general musical style and vibe in 2-3 sentences.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bio: { type: Type.STRING },
            fact: { type: Type.STRING, description: "A unique fact about the artist." }
          },
          required: ["bio", "fact"]
        }
      }
    });

    const jsonStr = response.text || "{}";
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Error:", error);
    return { bio: "A mysterious figure in the modern soundscape.", fact: "Their origins are unknown." };
  }
};

export const getSongInsights = async (title: string, artist: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide creative insights for the song "${title}" by "${artist}". Include a poetic 4-line lyric snippet (original or inspired), a dominant mood, and a "vibe color" in hex format.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            lyrics: { type: Type.STRING },
            mood: { type: Type.STRING },
            vibeColor: { type: Type.STRING },
            bpm: { type: Type.INTEGER }
          },
          required: ["lyrics", "mood", "vibeColor", "bpm"]
        }
      }
    });

    const jsonStr = response.text || "{}";
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Error:", error);
    return { 
      lyrics: "Neon lights reflecting in the rain,\nDigital echoes masking the pain,\nSearching for signal in the static blue,\nWaiting for a rhythm to break through.",
      mood: "Melancholic Cyberpunk",
      vibeColor: "#0ff05a",
      bpm: 120
    };
  }
};
