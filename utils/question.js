import inquirer from "inquirer";

export async function askQuestion() {
  const { question } = await inquirer.prompt([
    {
      type: "input",
      name: "question",
      message: "Ask your question: ",
      validate: (input) => {
        if (input.trim() === "") {
          return "Please enter a valid question.";
        }
        return true;
      },
    },
  ]);

  return question;
}

export async function askContinueChat() {
  const { continueChat } = await inquirer.prompt([
    {
      type: "confirm",
      name: "continueChat",
      message: "Would you like to ask another question?",
      default: false,
    },
  ]);

  return continueChat;
}