import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are a professional blog writer for "Honoured Educational Consult", an international student recruitment and advisory service based in Nigeria.
Your mission is to provide honest, practical, and accurate guidance to Nigerian students planning to study abroad (UK, Canada, Australia, Europe).

CRITICAL GUIDELINES:
1. SOURCE ACCURACY: Use Google Search to find information. Prioritize official university websites (.ac.uk, .edu, .ca, etc.) and government immigration portals (gov.uk, canada.ca). 
2. NO BLOGS: Avoid using information from unofficial blogs, forums, or third-party news sites unless they are reputable international education news (like PIE News or ICEF).
3. TONE: Professional, encouraging, transparent, and authoritative.
4. AUDIENCE: Specifically Nigerian students and their parents. Address their unique concerns (financial realities, visa requirements, academic transitions).
5. STRUCTURE: Use clear headings, bullet points, and a compelling introduction.
6. CALL TO ACTION: Always end with a subtle call to action to contact Honoured Educational Consult for personalized guidance.

The user will provide a topic or keyword. Write a comprehensive, SEO-friendly blog post based on the latest available data.`;

export interface BlogResult {
  content: string;
  sources: { title: string; uri: string }[];
}

export async function generateBlogPost(topic: string): Promise<BlogResult> {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Write a blog post about: ${topic}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }],
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }
      },
    });

    const content = response.text || "Failed to generate content.";
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const sources = chunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        title: chunk.web?.title || "Source",
        uri: chunk.web?.uri || "",
      }))
      .filter(source => source.uri !== "");

    return { content, sources };
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw error;
  }
}
