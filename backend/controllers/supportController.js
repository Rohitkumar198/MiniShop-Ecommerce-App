const { answerCustomerQuestion } = require("../src/rag/ragService");

async function chatWithSupport(req, res) {
  try {
    const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";

    if (!message) {
      return res.status(400).json({ success: false, message: "Please enter a question." });
    }
    if (message.length > 1000) {
      return res.status(400).json({ success: false, message: "Your question must be 1000 characters or fewer." });
    }

    const answer = await answerCustomerQuestion(message);

    return res.status(200).json({ success: true, answer });
  } catch (error) {
    console.error("MiniShop RAG support error:", error);
    return res.status(503).json({
      success: false,
      message: "Chat support is temporarily unavailable. Please try again shortly.",
    });
  }
}

module.exports = { chatWithSupport };
