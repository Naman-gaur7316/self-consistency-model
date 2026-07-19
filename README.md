# LLM got latent

The name of this cli app is LLM got latent. It's a simple llm orchestration app where user ask question and it's answered by multiple llms (I used 3 llms for now) and then those answers were judged by a Judge llm (I named the judge as LLM Raina for fun). Judge evaluates every answer and give scores and the llm which got highest scores will be the winner and then the model returns the winner answer with remarks and the scores acquired by the llm. This is the very basic explanantion of my small cli based app.

## Features

- Prompts a user for a question, forwards it to a multiple model providers, judge evaluates the answer and winner is chosen.
- Winner response is a markdown and formatted by markdown package and then it get logged on console.
- User can continue asking different question as I used loop to start the whole flow again in main function.

## Prerequisites

- Node.js 14 or later
- `npm` (or `yarn`) to install dependencies
- Ensure your `package.json` sets `"type": "module"` if you plan to run `node index.js` directly (the code uses ES module imports).

## Install

```bash
npm install
```

## Run

Start the app from the project root:

```bash
node index.js
```

Or add an npm script in `package.json` and run `npm start`.

## CodeRun Example

Watch a short demo of the app here: [CodeRun example](https://drive.google.com/file/d/1Mmt2R3uRHuYNN5gX80ZaUkFQclzGijNb/view?usp=sharing)

## Project Structure

- `data.js` — shared sample data or configuration used by the app
- `index.js` — application entry point; shows a banner, asks a question and calls the model provider
- `package.json` — Node package manifest and scripts
- `providers/models.js` — wraps the model invocation (the LLM or model API integration)
- `providers/judge.js` — logic for judging or scoring model responses (optional/extendable)
- `utils/question.js` — prompts and reads a question from the user
- `utils/ui.js` — banner, participant list and other UI helpers

## How it works (high level)

1. `index.js` displays a banner and participant information.
2. The app prompts the user for a question via `utils/question.js`.
3. The question is passed to `providers/models.js` which returns a response from the configured model.
4. Optional judge logic in `providers/judge.js` can be applied to the model output and presented back to the user.


