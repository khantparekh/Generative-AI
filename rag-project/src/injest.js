import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import {RecursiveCharacterTextSplitter} from "@langchain/textsplitters";
import { PineconeStore } from "@langchain/pinecone";
import {embeddings, pinecodeIndex, namespace} from "./pinecone.js"

// 1. Load pdf
const loader = new PDFLoader("data/company-policy.pdf");
const docs = await loader.load();
console.log(docs);

// 2. chunk pdf

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 100,
});

const chunks = await splitter.splitDocuments(docs);
console.log("Chunks are created: ",chunks);

// 3. create embeddings for each chunk
// 4. store embeddings in vector database

await PineconeStore.fromDocuments(chunks, embeddings, {
    pineconeIndex: pinecodeIndex,
    namespace: namespace,
});

console.log("All chunks embedding are stored");