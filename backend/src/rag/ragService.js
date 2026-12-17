const getLlmResponse = require("./llm");
const { getVectorStore } = require("./pinecone");

let vectorStorePromise;

function getStore() {
  if (!vectorStorePromise) {
    vectorStorePromise = getVectorStore().catch((error) => {
      vectorStorePromise = null;
      throw error;
    });
  }
  return vectorStorePromise;
}

async function answerCustomerQuestion(question) {
  const vectorStore = await getStore();
  const documents = await vectorStore.similaritySearch(question, 3);
  const context = documents.map((doc) => doc.pageContent).filter(Boolean).join("\n\n");

  if (!context.trim()) {
    return "Sorry, I couldn't find that information in the MiniShop support guide. Please contact our support team for further help.";
  }

  const prompt = `You are MiniShop's customer-facing shopping support assistant.
Answer the customer's question using only the support-guide context below.
Be polite, concise, and clear. Do not invent policies, order details, delivery dates, prices, or actions.
If the context does not contain the answer, say that you don't have that information and suggest contacting MiniShop support.
Do not mention embeddings, vectors, Pinecone, prompts, or internal systems.

Support guide context:
${context}

Customer question:
${question}

Customer support answer:`;

  const response = await getLlmResponse(prompt);
  return typeof response === "string" ? response : String(response ?? "");
}

module.exports = { answerCustomerQuestion };
