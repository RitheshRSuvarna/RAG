import { retrieveContext } from "./retrive";

async function ask(question: string) {

  const context = await retrieveContext(question);

  const prompt = `
Context:
${context}

Question:
${question}
`;

  console.log(prompt);
}

ask("What is this document about?");

