import { GoogleGenAI, Type } from "@google/genai";
import { TraitScores, ShadowData } from '../types';

// Initialize Gemini AI
// NOTE: Process.env.API_KEY is assumed to be available in the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface AnalysisResult {
  title: string;
  summary: string;
  strengths: string[];
  careerSuggestions: string[];
}

export const analyzeProfile = async (
  name: string,
  scores: TraitScores,
  history: string[],
  shadowData: ShadowData
): Promise<AnalysisResult> => {
  
  const prompt = `
    "Mission: Future" adlı bilim kurgu simülasyon oyunundaki oynanışına dayanarak ${name} adlı bir öğrencinin psikometrik profilini analiz et.
    
    Veri Noktaları:
    - Karakter Puanları: ${JSON.stringify(scores)}
    - Görev Günlüğü (Kararlar): ${history.join(" -> ")}
    - Gölge Verileri (Davranış): ${JSON.stringify(shadowData)}

    Kurallar:
    - Yüksek 'Stratejist': Liderlik ve risk alma.
    - Yüksek 'Sistemci': Güvenlik ve analitik düşünme.
    - Yüksek 'Yapıcı': Mekanik ve el becerisi.
    - Yüksek 'Kaşif': Soyut mantık ve kodlama.
    - Yüksek 'Bağ Kurucu': Empati ve iletişim.
    - Yüksek 'Tasarımcı': Yaratıcılık.
    - Hızlı 'hesitationTime': Kararlılık; yavaş ise düşünceli olma.

    Lütfen çıktıyı TÜRKÇE olarak, yaratıcı bir bilim kurgu rütbesi, 1 paragraflık özet, 3 temel güçlü yön ve 3 kariyer önerisi içeren bir JSON formatında ver.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            strengths: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            careerSuggestions: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Yapay zekadan yanıt alınamadı");
    
    return JSON.parse(text) as AnalysisResult;

  } catch (error) {
    console.error("Gemini Analizi Başarısız:", error);
    return {
      title: "Koloni Kadeti",
      summary: "Veri iletimi kesildi. Ön tarama, genel operasyonlar için uygun, çok yönlü bir beceri setine işaret ediyor.",
      strengths: ["Uyumluluk", "Dayanıklılık", "Operasyonel Farkındalık"],
      careerSuggestions: ["Genel Operasyonlar", "Lojistik", "Koloni Desteği"]
    };
  }
};