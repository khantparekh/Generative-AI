import "dotenv/config";
import {getLLMResponse} from "./src/llm.js";

let prompt = "What is the capital of India?";

let response = await getLLMResponse(prompt);

console.log(response);