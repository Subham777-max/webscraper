import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { config } from "../config/config.js";
import { SYSTEM_PROMPT } from "../llm/prompts/summarize.prompt.js";
import AppError from "../utils/errors/AppError.js";

const geminiModel = new ChatGoogleGenerativeAI({
  model: config.GEMINI_MODEL,
  apiKey: config.GEMINI_API_KEY,
  temperature: 0.2,
});

/**
 * Extracts plain text from LangChain AIMessage content (string or block array).
 * @param {string | Array} content
 * @returns {string}
 */
function extractMessageText(content) {
  if (typeof content === "string") {
    return content.trim();
  }
  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part === "string" ? part : part?.text || ""))
      .join("")
      .trim();
  }
  return "";
}

/**
 * Summarizes extracted webpage text using Google Gemini via LangChain.
 * @param {{ title: string, url: string, content: string }} payload
 * @returns {Promise<{ summary: string, model: string }>}
 */
export async function summarizeContent({ title, url, content }) {
  try {
    const response = await geminiModel.invoke([
      new SystemMessage(SYSTEM_PROMPT),
      new HumanMessage(
        `Title: ${title}\nURL: ${url}\n\nExtracted Webpage Content:\n${content}`
      ),
    ]);

    const summary = extractMessageText(response?.content);

    if (!summary) {
      throw new AppError(
        "Failed to generate AI summary. Please check your Gemini API key and try again.",
        502
      );
    }

    return {
      summary,
      model: config.GEMINI_MODEL,
    };
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    console.error("Gemini AI error:", err);
    throw new AppError(
      "Failed to generate AI summary. Please check your Gemini API key and try again.",
      502
    );
  }
}
