import { ChatGroq } from "@langchain/groq";
import "dotenv/config";
import rl from "readline/promises";
import { stdin, stdout } from "process";

const readLine = rl.createInterface({
    input: stdin,
    output: stdout,
});

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY,
});

while(true){
    let userInput = await readLine.question("Enter your Message: ");

    const response = await llm.stream([
        {
            role: "user",
            content: userInput,
        }
    ]);

    for await (const chunk of response){
        stdout.write(chunk.content);
    }

    stdout.write("\n\n");
}