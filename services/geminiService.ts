import { GoogleGenAI } from "@google/genai";
import { getSkuSystemInstruction } from "./skuLogic";
import { SkuItem } from "../types";

const parseCSV = (csvText: string): SkuItem[] => {
  const lines = csvText.trim().split('\n');
  const items: SkuItem[] = [];

  // Start from index 1 to skip header if present, or check for header
  const startIndex = lines[0].includes('CODIGO;DESCRIPCION;FAMILIA') ? 1 : 0;

  for (let i = startIndex; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    const parts = line.split(';');
    if (parts.length >= 3) {
      items.push({
        code: parts[0].trim(),
        description: parts[1].trim(),
        family: parts[2].trim()
      });
    }
  }
  return items;
};

export const generateSkus = async (
  itemList: string,
  familyOverride: string | null = null
): Promise<{ rawCsv: string; items: SkuItem[] }> => {
  
  if (!process.env.API_KEY) {
      throw new Error("Falta la clave API. Por favor configure la variable de entorno API_KEY.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: itemList,
      config: {
        systemInstruction: getSkuSystemInstruction(familyOverride),
        temperature: 0.1, // Low temperature for deterministic, rule-following output
        maxOutputTokens: 8192,
      },
    });

    const text = response.text;
    
    if (!text) {
      throw new Error("No se generó respuesta de la IA.");
    }

    // Clean up potential markdown code blocks if the model adds them despite instructions
    const cleanText = text.replace(/```csv/g, '').replace(/```/g, '').trim();

    const items = parseCSV(cleanText);
    
    return {
      rawCsv: cleanText,
      items
    };

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Error al generar SKUs.");
  }
};