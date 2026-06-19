import { GoogleGenAI, Type } from "@google/genai";
import { GeneratorOptions, SongLyrics } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateLyrics(options: GeneratorOptions): Promise<SongLyrics> {
  const prompt = `
    Sei un paroliere professionista esperto. Genera il testo di una canzone basandoti sui seguenti parametri:
    - Titolo/Idea: ${options.title}
    - Tema: ${options.theme}
    - Artista di ispirazione: ${options.inspirationArtist}
    - Genere: ${options.genre}
    - Tono emotivo: ${options.tone}
    - Tipo di voce: ${options.voiceType} (${options.voiceAge})
    - Lingua: ${options.language}
    - Target: ${options.target}
    - Registro: ${options.register}
    - Intensità emotiva: ${options.intensity}/5
    - Struttura: ${options.structure}
    - Durata: ${options.duration}
    - Parole chiave: ${options.keywords.join(', ')}
    - Parole da evitare: ${options.avoidWords.join(', ')}
    
    Opzioni avanzate:
    - Rime evidenti: ${options.advanced.rhymes}
    - Ritornello memorabile: ${options.advanced.catchyChorus}
    - Stile radiofonico: ${options.advanced.radioStyle}
    - Stile TikTok: ${options.advanced.tiktokStyle}
    - Più poetico: ${options.advanced.morePoetic}
    - Più commerciale: ${options.advanced.moreCommercial}
    - Aggiungi bridge: ${options.advanced.addBridge}
    - Hook iniziale forte: ${options.advanced.strongHook}

    Il testo deve essere suddiviso in sezioni: [INTRO], [STROFA 1], [RITORNELLO], [STROFA 2], [BRIDGE], [FINALE].
    Il ritornello deve essere particolarmente forte e memorabile.
    Evita banalità e contenuti offensivi.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          intro: { type: Type.STRING },
          verses: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          chorus: { type: Type.STRING },
          bridge: { type: Type.STRING },
          outro: { type: Type.STRING },
          fullText: { type: Type.STRING }
        },
        required: ["title", "verses", "chorus", "fullText"]
      }
    }
  });

  try {
    return JSON.parse(response.text || "{}") as SongLyrics;
  } catch (e) {
    console.error("Error parsing AI response", e);
    throw new Error("Errore nella generazione del testo");
  }
}
