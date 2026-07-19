import figlet from "figlet";
import chalk from "chalk";
import { models } from "../data.js";
import Table from "cli-table3";
import boxen from "boxen";
import { marked } from "marked";
import TerminalRenderer from "marked-terminal";
import { markedTerminal } from "marked-terminal";
import { Marked } from "marked";

marked.use(
  markedTerminal({
    width: 80,
    reflowText: true,
  })
);

export function showBanner() {
  const title = figlet.textSync("LLM Got Latent", {
    horizontalLayout: "default",
  });

  console.clear();

  console.log(title);

  console.log(
    chalk.gray("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"),
  );

  console.log(
    chalk.cyanBright.bold("Where LLMs compete and AI decides the winner"),
  );

  console.log(
    chalk.gray("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"),
  );
}

export function showParticipants() {
  console.log(chalk.cyanBright.bold("Participants: \n"));

  models.forEach((model) =>
    console.log(chalk.yellowBright(`- ${model}` + "\n")),
  );

  console.log(
    chalk.gray("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n"),
  );
}

export function showJudgement(response) {
  console.log("\n");
  console.log(
    chalk.gray("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"),
  );
  console.log(
    boxen(`Answer: ${response.llm}`, {
      title: "Winner",
      titleAlignment: "center",
    }),
  );
  formatMarkdown(response.answer || "");
  console.log(chalk.cyanBright.bold("Winning scores: \n"));

  const table = new Table({
    head: [chalk.blueBright("Criteria"), chalk.blueBright("Score")],
    colWidths: [25, 10],
    style: {
      head: [],
      border: [],
    },
  });

  Object.entries(response.scores).forEach(([criteria, score]) => {
    table.push([criteria, score]);
  });

  console.log(table.toString());

  console.log(
    boxen(response.remarks, {
      title: "Judge Remarks",
      borderColor: "yellow",
      borderStyle: "round",
      padding: 1,
    }),
  );

  console.log(
    chalk.gray("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"),
  );
}

function formatMarkdown(content = "") {
  console.log(
    boxen(marked.parse(content), {
      title: "📖 Winning Answer",
      titleAlignment: "center",
      borderColor: "cyan",
      borderStyle: "round",
      padding: 1,
    }),
  );
}

formatMarkdown(`Let's solve the expression step by step:

Given:
3 * 3 + 2 / 4 - 10 * 5

**Order of operations (PEMDAS/BODMAS):**
1. Parentheses/Brackets
2. Exponents/Orders
3. Multiplication and Division (from left to right)
4. Addition and Subtraction (from left to right)

**Step-by-step:**

1. **Multiplication and Division:**
   - 3 * 3 = 9
   - 2 / 4 = 0.5
   - 10 * 5 = 50

Now substitute these values back:
9 + 0.5 - 50

2. **Addition and Subtraction:**
   - 9 + 0.5 = 9.5
   - 9.5 - 50 = -40.5

**Final Answer:**
**-40.5**`);
