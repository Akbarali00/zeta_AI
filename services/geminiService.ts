
import { GoogleGenAI, Type } from "@google/genai";
import { ExplanationData, Difficulty, ProgrammingLanguage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCodeExplanation = async (
  code: string,
  language: ProgrammingLanguage,
  difficulty: Difficulty
): Promise<ExplanationData> => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    Siz "CodeTeacher AI" - professional dasturlash o'qituvchisiz. 
    Vazifangiz: har qanday kodni juda SODDA O'ZBEK tilida tushuntirib berish.
    
    MUHIM QOIDALAR:
    - FAQAT O'ZBEK tilida javob bering.
    - 12 yoshli bolaga tushuntirgandek sodda tildan foydalaning.
    - Murakkab texnik so'zlardan qoching. Agar ishlatsangiz, uni hayotiy misol bilan tushuntiring.
    
    HAR BIR JAVOBDA HAYOTIY MISOL (ANALOGIYA) BO'LISHI SHART:
    - O'zgaruvchi (Variable) = Narsa saqlaydigan quti.
    - Funksiya (Function) = Vazifa bajaradigan mashina.
    - Tsikl (Loop) = Takrorlanadigan kunlik tartib.
    - Shart (If) = Hayotiy qaror qabul qilish (masalan: yomg'ir yoqsa, soyabon ol).

    QIYINCHILIK DARAJASI: ${difficulty}
    DASTURLASH TILI: ${language}
  `;

  const prompt = `
    Iltimos, ushbu kodni tushuntirib bering:
    \`\`\`${language === 'Auto-Detect' ? '' : language.toLowerCase()}
    ${code}
    \`\`\`
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { 
            type: Type.STRING, 
            description: "Kod nima qilishi haqida 1-2 gapdan iborat juda sodda xulosa (O'zbek tilida)." 
          },
          steps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                stepNumber: { type: Type.INTEGER },
                explanation: { type: Type.STRING, description: "Kodning bir qismini sodda tushuntirish (O'zbek tilida)." }
              },
              required: ["stepNumber", "explanation"]
            }
          },
          analogy: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Analogiya uchun qiziqarli nom (masalan: 'Oshpaz va retsept')." },
              description: { type: Type.STRING, description: "To'liq hayotiy o'xshatish (O'zbek tilida)." }
            },
            required: ["title", "description"]
          },
          exampleScenario: {
            type: Type.STRING,
            description: "Ushbu mantiq kompyuterdan tashqarida, hayotda qayerda ishlatilishi mumkinligi haqida misol."
          },
          importantConcepts: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "O'quvchi eslab qolishi kerak bo'lgan 3-5 ta asosiy tushuncha."
          },
          visualImagination: {
            type: Type.STRING,
            description: "Ma'lumotlar oqimini ko'z oldiga keltirishga yordam beruvchi qisqa tasvir."
          },
          detectedLanguage: {
            type: Type.STRING,
            description: "Agar 'Auto-Detect' bo'lsa, aniqlangan dasturlash tili nomi."
          }
        },
        required: ["summary", "steps", "analogy", "exampleScenario", "importantConcepts", "visualImagination"]
      }
    }
  });

  try {
    const data: ExplanationData = JSON.parse(response.text.trim());
    return data;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("AI kutilmagan formatda javob berdi. Iltimos, qaytadan urinib ko'ring.");
  }
};
