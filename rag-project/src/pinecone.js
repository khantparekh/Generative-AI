import "dotenv/config";
import { Pinecone } from '@pinecone-database/pinecone';
import { PineconeEmbeddings, PineconeStore } from "@langchain/pinecone";

export const embeddings = new PineconeEmbeddings({
    model: "multilingual-e5-large",
});

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
});

export const pinecodeIndex = pc.Index(process.env.PINECONE_INDEX);

export const namespace = "novabyte-policy";

export const getVectorStore = async () => {
    return await PineconeStore.fromExistingIndex(embeddings, {
        pineconeIndex: pinecodeIndex,
        namespace: namespace,
    });
}
