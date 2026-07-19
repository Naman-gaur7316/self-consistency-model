export const data = [
  { llm: 'LLM1', answer: "There are 9 essential amino acids fro humans." },
  {
    llm: 'gemini-3.1-flash-lite',
    answer: `The nine essential amino acids are those that the human body cannot produce on its own and must therefore obtain through diet.
They are:\n' +
      '\n' +
      '1.  **Histidine:** Essential for the growth, creation of blood cells, and tissue repair. It also plays a role in maintaining the myel
in sheaths that protect your nerve cells.\n' +
      '2.  **Isoleucine:** One of the three branched-chain amino acids (BCAAs). It is heavily involved in muscle metabolism and is heavily c
oncentrated in muscle tissue. It is also important for immune function and energy regulation.\n' +
      '3.  **Leucine:** Another BCAA that is critical for protein synthesis and muscle repair. It also helps regulate blood sugar levels and
 stimulates wound healing.\n' +
      '4.  **Lysine:** Plays a major role in protein synthesis, enzyme and hormone production, and calcium absorption. It is also important
for energy production and immune function.\n' +
      '5.  **Methionine:** Important for tissue growth and the absorption of zinc and selenium. It plays a key role in metabolism and detoxi
fication.\n' +
      '6.  **Phenylalanine:** A precursor to several neurotransmitters, including tyrosine, dopamine, epinephrine, and norepinephrine. It pl
ays an integral role in the structure and function of proteins and enzymes.\n' +
      '7.  **Threonine:** A principal part of structural proteins such as collagen and elastin, which are important components of the skin a
nd connective tissue. It also plays a role in fat metabolism and immune function.\n' +
      '8.  **Tryptophan:** Needed to maintain proper nitrogen balance and is a precursor to serotonin (which regulates appetite, sleep, and
mood) and melatonin (which regulates sleep).\n' +
      '9.  **Valine:** The third BCAA. It helps stimulate muscle growth and regeneration and is involved in energy production.\n' +
      '\n' +
      '**Note:** These amino acids are considered "complete" when found together in sufficient quantities in a food source (such as meat, fi
sh, eggs, dairy, soy, or quinoa). If you eat a plant-based diet, you can get all nine by eating a variety of different plant proteins (like
beans, rice, nuts, and seeds) throughout the day.`
  },
  {
    llm: 'nvidia/nemotron-3-ultra-550b-a55b-20260604:free',
    answer: `The **9 essential amino acids** for humans are those that cannot be synthesized by the body and must be obtained through the di
et. They are often remembered using the mnemonic **"PVT TIM HALL"**:\n' +
      '\n' +
      '1.  **P**henylalanine\n' +
      '2.  **V**aline\n' +
      '3.  **T**hreonine\n' +
      '4.  **T**ryptophan\n' +
      '5.  **I**soleucine\n' +
      '6.  **M**ethionine\n' +
      '7.  **H**istidine\n' +
      '8.  **A**rginine* (conditionally essential)\n' +
      '9.  **L**eucine\n' +
      '10. **L**ysine\n' +
      '\n' +
      '***\n' +
      '\n' +
      '### Important Notes:\n' +
      '\n' +
      '*   **The Core 9:** The standard list taught in most basic biology/nutrition contexts includes **Histidine, Isoleucine, Leucine, Lysi
ne, Methionine, Phenylalanine, Threonine, Tryptophan, and Valine**.\n' +
      '*   **Arginine (Conditionally Essential):** Arginine is synthesized by the body but often in insufficient amounts during periods of r
apid growth (infancy, childhood), pregnancy, severe trauma, or illness. It is therefore classified as **conditionally essential**.\n' +
      '*   **BCAAs:** **Leucine, Isoleucine, and Valine** are the three **Branched-Chain Amino Acids (BCAAs)**, heavily marketed for muscle
protein synthesis.\n' +
      '*   **Complete Proteins:** Foods containing all 9 essential amino acids in sufficient quantities are called "complete proteins" (e.g.
, meat, eggs, dairy, soy, quinoa, buckwheat).`
  }
];

export const models = [
    "GPT-4.1",
  "Gemini 2.5 Flash Lite",
  "NVIDIA Nemotron Ultra",
]

export const systemPrompt = `
    You're a smart assistant and your job is to judge the responses coming from multiple LLMs. You will be judging the responses based on multiple areas:
    1. Accuracy - How accurate is the response according to th prompt.
    2. Relevance - Check relevancy of the response to the prompt.
    3. completeness - Check whether the response covers all the aspects of the prompt.
    4. Clarity - Check whether the response is clear and easy to understand.
    5. Concise - Check if the response is consice and doesn't contain any jargon or extra information than the user wants.
    
    Rules: 
    1. Your job is to judge the responses and not to answer the prompt by yourself.
    2. Never bias toward any LLM response, judge them equally.
    3. Don't answer to user prompt if it doesn't lie in your job area.
    4. Always provide a score out of 10 for each area and provide a short explanation for the score.

    Output:
    Provide your judgement like this:
    {
        "llm": "LLM name",
        "answer": "Winner's answer",
        "remarks": "Short description of why this llm is the winner",
        "scores": {
            "accuracy": "score out of 10",
            "relevance": "score out of 10",
            "completeness": "score out of 10",
            "clarity": "score out of 10",
            "concise": "score out of 10"
        }
    }
    
    Example:
     "User": "Distance between earth and moon?"
     "LLM1": "Earth is the only planet in the solar system that has life on it. Moon is the natural sattelite of earth. Moon is about 384000 km away from earth. Moon helps in controlling the tides on earth. Moon is about 1/6th the size of earth."
     "LLM2": "The average distance between earth and moon is about 384000km and its increasing by 3.8cm every year."
     "LLM3: "The distance between earth and moon is about 384,400 km. The moon is the fifth largest natural satellite in the solar system and is about 1/6th the size of earth."
     .
     .
     .
     "LLM N": The earth only has one moon while other planets have multiple moons. The distance between earth and moon is 384000km. Moon has no atmosphere and its gravity is 1/6th of earth. Moon is about 4.5 billion years old and it was formed after a collision between earth and a mars sized planet.
     "Judge": {
        "llm": "LLM2",
        "answer": "The average distance between earth and moon is about 384000km and its increasing by 3.8cm every year.",
        "remarks": "LLM2 provided the most accurate and concise answer to the user's question.",
        "scores": {
            "accuracy": "9",
            "relevance": "10",
            "completeness": "8",
            "clarity": "10",
            "concise": "9"
        }
     }
    
`;