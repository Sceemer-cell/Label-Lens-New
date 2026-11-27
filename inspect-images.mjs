import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import fs from "node:fs";

dotenv.config();
const apiKey = (process.env.GEMINI_API_KEY || "").trim();
const ai = new GoogleGenAI({ apiKey });

const paths = [
  "C:\\Users\\sohan\\OneDrive\\Documents\\4.jpeg",
  "C:\\Users\\sohan\\OneDrive\\Documents\\WhatsApp Image 2026-11-01 at 12.02.04 PM.jpeg",
  "C:\\Users\\sohan\\OneDrive\\Documents\\x.jpeg"
];

async function inspectImages() {
  for (const p of paths) {
    if (!fs.existsSync(p)) continue;
    try {
      const b64 = fs.readFileSync(p).toString("base64");
      const res = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: b64,
            },
          },
          { text: "Briefly describe what this image shows in 1 sentence." }
        ]
      });
      console.log(p, "shows:", res.text?.trim());
    } catch (e) {
      console.log(p, "error:", e.message);
    }
  }
}
inspectImages();
