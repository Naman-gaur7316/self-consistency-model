import dotenv from "dotenv";
dotenv.config();

import OpenAI from "openai";
import { GoogleGenAI } from "@google/genai";
import ora from "ora";
import chalk from "chalk";
import { judge } from "./judge.js";
import { formatErrorMessage } from "../utils/errors.js";

const openai = new OpenAI();
const gemini = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const openRouter = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

export function callGPT(prompt) {
  return openai.responses.create({
    model: "gpt-4.1",
    input: prompt,
  });
}

export function callGemini(prompt) {
  return gemini.models.generateContent({
    model: "gemini-3.1-flash-lite",
    contents: prompt,
  });
}

export function callOpenRouter(prompt) {
  return openRouter.chat.completions.create({
    model: "nvidia/nemotron-3-ultra-550b-a55b:free",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });
}

function getResponseText(response) {
  if (typeof response?.text === "string") {
    return response.text;
  }

  if (typeof response?.output_text === "string") {
    return response.output_text;
  }

  if (response?.choices?.[0]?.message?.content) {
    return response.choices[0].message.content;
  }

  const parts = response?.candidates?.[0]?.content?.parts;
  if (Array.isArray(parts) && parts[0]?.text) {
    return parts[0].text;
  }

  return "";
}

function formatProviderResponse(providerName, response) {
  return {
    llm: response?.model || response?.modelVersion || providerName,
    answer: getResponseText(response),
  };
}

export const getModelResponse = async (prompt) => {
  const start = performance.now();
  const spinner = ora("\nGenerating responses from LLMs...").start();

  const providerCalls = [
    { name: "GPT-4.1", result: callGPT(prompt) },
    { name: "Gemini 2.5 Flash Lite", result: callGemini(prompt) },
    { name: "NVIDIA Nemotron Ultra", result: callOpenRouter(prompt) },
  ];

  const settledResults = await Promise.allSettled(
    providerCalls.map((provider) => provider.result),
  );

  const end = performance.now();
  const timeTaken = (end - start) / 1000;
  spinner.succeed(`\nResponses generated in ${timeTaken.toFixed(2)} seconds.`);

  const responses = [];
  const errors = [];

  settledResults.forEach((result, index) => {
    const provider = providerCalls[index];

    if (result.status === "fulfilled") {
      responses.push(formatProviderResponse(provider.name, result.value));
      return;
    }

    errors.push(`${provider.name}: ${formatErrorMessage(result.reason)}`);
  });

  if (responses.length === 0) {
    throw new Error(`All providers failed. ${errors.join(" | ")}`);
  }

  if (errors.length > 0) {
    console.warn(
      chalk.yellowBright(`\nSome providers failed and were skipped: ${errors.join(" | ")}`),
    );
  }

  console.log(chalk.yellowBright.bold("\nSending participant responses for judging\n"));
  await judge(responses, prompt);
};