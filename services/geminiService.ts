
import { GoogleGenAI } from "@google/genai";

// Ensure the API_KEY is available in the environment variables
const apiKey = process.env.API_KEY;
if (!apiKey) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey });

const model = "gemini-2.5-flash";

export async function generateVideoIdea(): Promise<string> {
    const prompt = `
        Generate a creative and engaging YouTube video idea.
        It should be a single, concise concept.
        Make it sound exciting and unique.
        For example: "Building a miniature, fully-functional city for hamsters" or "I survived 24 hours in a completely silent room - here's what happened".
        Do not use markdown or formatting. Just provide the raw text of the idea.
    `;

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
                temperature: 1.0,
                topP: 0.95,
            }
        });
        
        const text = response.text.trim();

        if (!text) {
            throw new Error("Received an empty response from the API.");
        }
        
        return text;

    } catch (error) {
        console.error("Error generating content with Gemini API:", error);
        throw new Error("Failed to communicate with the AI model.");
    }
}
