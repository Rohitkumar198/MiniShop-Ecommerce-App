const { Pinecone } = require("@pinecone-database/pinecone");
const { PineconeEmbeddings, PineconeStore } = require("@langchain/pinecone");

const INDEX_NAME = "minishop";
const namespace = "ecommerce";

let embeddings;
let pineconeIndex;

function getPineconeIndex() {
  if (!pineconeIndex) {
    const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY }); // from backend/.env
    pineconeIndex = pc.Index(INDEX_NAME);
  }
  return pineconeIndex;
}

function getEmbeddings() {
  if (!embeddings) {
    embeddings = new PineconeEmbeddings({ model: "multilingual-e5-large" });
  }
  return embeddings;
}

async function getVectorStore() {
  return PineconeStore.fromExistingIndex(getEmbeddings(), {
    pineconeIndex: getPineconeIndex(),
    namespace,
  });
}

module.exports = { getVectorStore, getPineconeIndex, getEmbeddings, namespace };
