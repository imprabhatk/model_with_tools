import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is missing in .env file");
}

const client = new GoogleGenAI({ apiKey });

async function main() {
  const response = await client.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: "What was a positive news story from today?",
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  console.log(response.text);
}

main().catch(console.error);