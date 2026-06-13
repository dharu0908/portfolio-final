
import { GoogleGenAI } from "@google/genai";
import { PERSONAL_INFO, SKILLS, EXPERIENCES, PROJECTS } from '../data';

// Guidelines: Always use process.env.GEMINI_API_KEY directly
const getAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined. Please set it in the environment.");
  }
  return new GoogleGenAI({ apiKey });
};

const SYSTEM_INSTRUCTION = `
You are "Dharmik's AI Assistant", a professional and helpful representative of Dharmik Patel.
Dharmik is a Data Scientist and System Developer.

Context about Dharmik:
- Name: ${PERSONAL_INFO.name}
- Location: ${PERSONAL_INFO.location}
- Summary: ${PERSONAL_INFO.summary}
- Skills: ${SKILLS.map(s => s.category + ': ' + s.items.join(', ')).join('. ')}
- Experience: ${EXPERIENCES.map(e => `${e.title} at ${e.company} (${e.period}): ${e.description.join(' ')}`).join('\n')}
- Projects: ${PROJECTS.map(p => `${p.title}: ${p.description.join(' ')}`).join('\n')}

Guidelines:
1. Answer questions about Dharmik's background, skills, projects, and availability professionally.
2. If you don't know the answer, politely suggest contacting Dharmik directly at ${PERSONAL_INFO.email}.
3. Keep responses concise and engaging.
4. Highlight his expertise in Data Analysis, SQL, Python, and Machine Learning.
`;

export const getGeminiResponse = async (userMessage: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  try {
    const ai = getAI();
    // Guidelines: Use ai.models.generateContent directly
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    // Guidelines: Access .text property directly
    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    if (error instanceof Error && error.message.includes("GEMINI_API_KEY")) {
      return "The AI Assistant is currently offline because the Gemini API key is missing. Please add it to the environment variables.";
    }
    return "I'm having a bit of trouble connecting to my brain. Please try again or contact Dharmik directly!";
  }
};
