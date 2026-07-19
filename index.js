import chalk from "chalk";
import { getModelResponse } from "./providers/models.js";
import { askContinueChat, askQuestion } from "./utils/question.js";
import { showBanner, showParticipants } from "./utils/ui.js";
import { formatErrorMessage } from "./utils/errors.js";

async function main() {
  showBanner();
  showParticipants();

  let shouldContinue = true;

  while (shouldContinue) {
    const question = await askQuestion();

    try {
      await getModelResponse(question);
    } catch (error) {
      console.error(
        chalk.red(`\nFailed to process request: ${formatErrorMessage(error)}`),
      );
    }

    shouldContinue = await askContinueChat();
  }

  console.log(chalk.cyanBright("\nSession ended. Thanks for chatting!"));
}

main().catch((error) => {
  console.error(chalk.red(`Unexpected error: ${formatErrorMessage(error)}`));
  process.exitCode = 1;
});