const { GoogleGenerativeAI } = require("@google/generative-ai");
const config = require("../config/config");

class AIService {
  constructor() {
    if (!config.geminiApiKey) {
      throw new Error("GEMINI_API_KEY is not configured");
    }
    this.genAI = new GoogleGenerativeAI(config.geminiApiKey);
    this.model = this.genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  }

  async getAnswer(question) {
    if (!question || typeof question !== "string") {
      throw new Error("Question must be a non-empty string");
    }
    const sanitizedQuestion = question.trim();
    if (sanitizedQuestion.length === 0) {
      throw new Error("Question cannot be empty");
    }

    try {
      const prompt = `Answer the following question with a SINGLE WORD only. Do not provide explanations, punctuation, or multiple words. Just one word.\n\nQuestion: ${sanitizedQuestion}\n\nSingle-word answer:`;
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      const answer = text
        .trim()
        .split(/\s+/)[0]
        .replace(/[.,!?;:]/g, "");
      return answer;
    } catch (error) {
      console.error("AI Service Error:", error.message);
      throw new Error("AI service temporarily unavailable");
    }
  }
}

module.exports = AIService;
