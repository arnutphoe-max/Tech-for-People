
import { GoogleGenAI } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getDebtAdvice = async (debts: any[]) => {
  const ai = getAI();
  const debtSummary = debts.map(d => `- ${d.type}: ${d.amount} THB (${d.interestRate}% interest, ${d.source} source)`).join('\n');
  
  const prompt = `
    You are an expert debt relief counselor for the Thai Sang Thai party. 
    A citizen has the following debt situation:
    ${debtSummary}

    Please provide a compassionate, practical, and clear debt management plan in Thai. 
    Focus on:
    1. Which debt to prioritize (especially informal ones).
    2. Legal advice for dealing with informal lenders.
    3. How Thai Sang Thai policies might help them (mention general relief concepts).
    4. Encouragement for 'คนตัวเล็ก'.
    
    Keep the tone empowering and professional.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "ขออภัย ระบบไม่สามารถประมวลผลคำแนะนำได้ในขณะนี้ กรุณาลองใหม่ภายหลัง";
  }
};

export const getSkillRecommendation = async (interests: string) => {
  const ai = getAI();
  const prompt = `
    User interests/background: ${interests}
    
    As an AI Career Advisor for Thai Sang Thai's "Skill-to-Job Connect" program, recommend 3 specific modern career paths or micro-skills for 'คนตัวเล็ก' in Thailand. 
    Explain why they are high-demand and how they can start learning for free. 
    Response in Thai language with a friendly tone.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "ไม่สามารถแนะนำได้ในขณะนี้";
  }
};
