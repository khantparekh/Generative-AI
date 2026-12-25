import "dotenv/config";
import {getLLMResponse} from "./src/llm.js";
import {getVectorStore} from "./src/pinecone.js";

let question = "Explain how perfomance reviews are done in Novabyte company?";

const vectorStore = await getVectorStore();

const result = await vectorStore.similaritySearch(question, 3);
const context = result.map((docs) => docs.pageContent).join("\n");

const prompt = `Answer the question from only this context if the answer is not in the context
then just say "I dont know".

context: ${context}
question: ${question}
`;

let response = await getLLMResponse(prompt);

console.log(response);