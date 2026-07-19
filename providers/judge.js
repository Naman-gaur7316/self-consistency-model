import dotenv from "dotenv";
dotenv.config();

import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod.js";
import { z } from "zod";
import ora from "ora";
import chalk from "chalk";
import { systemPrompt } from "../data.js";
import { showJudgement } from "../utils/ui.js";
import { formatErrorMessage } from "../utils/errors.js";

const client = new OpenAI();

const responseSchema = z.object({
  llm: z.string(),
  answer: z.string(),
  remarks: z.string(),
  scores: z.object({
    accuracy: z.string(),
    relevance: z.string(),
    completeness: z.string(),
    clarity: z.string(),
    concise: z.string(),
  }),
});

export async function judge(responses, prompt) {
  const userString =
    `Question: ${prompt}\n\n` +
    responses
      .map((res) => {
        return `${res.llm}: ${res.answer}\n\n`;
      })
      .join("");

  const start = performance.now();

  const spinner = ora(
    `${process.env.JUDGE_NAME || "Judge"} judging responses from LLMs...`,
  ).start();

  try {
    const result = await client.responses.parse({
      model: "gpt-5.1",
      text: {
        format: zodTextFormat(responseSchema, "Judgement"),
      },
      instructions: systemPrompt,
      input: userString,
    });

    const end = performance.now();
    const timeTaken = (end - start) / 1000;
    spinner.succeed(`Judgement generated in ${timeTaken.toFixed(2)} seconds.`);

    const response = result.output_parsed;
    showJudgement(response);
  } catch (error) {
    spinner.fail("Judging failed.");
    console.error(chalk.red(`\nJudging error: ${formatErrorMessage(error)}`));
    throw error;
  }
}
