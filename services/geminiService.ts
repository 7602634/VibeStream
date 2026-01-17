
import { GoogleGenAI, Type } from "@google/genai";
import { Track } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const searchMusic = async (query: string): Promise<Track[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Search for music metadata for the query: "${query}". Provide real songs that would be on YouTube Music. Include title, artist, album, and estimated duration in seconds. Return at least 5 results.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING },
            artist: { type: Type.STRING },
            album: { type: Type.STRING },
            duration: { type: Type.NUMBER },
          },
          required: ["id", "title", "artist", "album", "duration"]
        }
      }
    }
  });

  try {
    const rawData = JSON.parse(response.text);
    return rawData.map((item: any, index: number) => ({
      ...item,
      id: item.id || `track-${Date.now()}-${index}`,
      coverUrl: `https://picsum.photos/id/${(index + 50) % 100}/400/400`,
      bitrate: '320kbps',
      sampleRate: '48000Hz',
    }));
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return [];
  }
};

export const fetchLyrics = async (title: string, artist: string): Promise<string[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Fetch or generate plausible lyrics for the song "${title}" by "${artist}". Break it down line by line into a JSON string array.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    return ["Lyrics not found", "Unable to load lyrics for this track."];
  }
};
