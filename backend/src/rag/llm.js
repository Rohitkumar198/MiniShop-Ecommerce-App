const { ChatGroq } = require("@langchain/groq");

let llm;

// Lazily created so the server can boot even before env vars are loaded/checked.
function getLlm() {
  if (!llm) {
    llm = new ChatGroq({
      model: "openai/gpt-oss-120b",
      temperature: 0,
      apiKey: process.env.GROQ_API_KEY, // from backend/.env (MiniShop env)
    });
  }
  return llm;
}

async function getLlmResponse(prompt) {
  const aiMsg = await getLlm().invoke(prompt);
  return aiMsg.content;
}

module.exports = getLlmResponse;
