import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let genAIInstance: any = null;

const getGenAI = () => {
  if (!genAIInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error("GEMINI_API_KEY is not defined");
    genAIInstance = new GoogleGenAI({ apiKey });
  }
  return genAIInstance; 
};

export const parseJobDescription = async (jdText: string) => {
  const genAI = getGenAI();
  const prompt = `
    Analyze the following job description and extract the details in JSON format.
    Fields to extract: 
    - company: Company name
    - role: Job title/role
    - skills: Array of required technical skills
    - niceToHave: Array of nice-to-have or preferred skills
    - seniority: Seniority level (e.g. Junior, Senior, Lead)
    - location: Job location
    - salaryRange: Salary range if mentioned (e.g. $100k - $120k)

    Job Description:
    """
    ${jdText}
    """

    Return ONLY the JSON object.
  `;

  try {
    const result = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });
    const text = await result.text;
    if (!text) throw new Error("Empty response from Gemini");

    const jsonStr = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Parsing Error:", error);
    throw new Error("Failed to parse job description with AI.");
  }
};

export const generateResumeSuggestions = async (jdText: string) => {
  const genAI = getGenAI();
  const prompt = `
    Based on the following job description, generate 3 to 5 strong, tailored resume bullet points that highlights relevant experience for this specific role.
    Use action verbs and result-oriented language.

    Job Description:
    """
    ${jdText}
    """

    Return the suggestions as a JSON array of strings.
    Return ONLY the JSON array.
  `;

  try {
    const result = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });
    const text = await result.text;
    if (!text) throw new Error("Empty response from Gemini");

    const jsonStr = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Suggestion Error:", error);
    throw new Error("Failed to generate resume suggestions with AI.");
  }
};
