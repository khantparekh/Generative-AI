import "dotenv/config";
import { ChatGroq } from "@langchain/groq";

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    temperature: 0,
    apiKey: process.env.GROQ_API_KEY,
});

const getLLMResponse = async (prompt) => {
    const response = await llm.invoke(prompt);
    return response.content;
};

export { getLLMResponse };