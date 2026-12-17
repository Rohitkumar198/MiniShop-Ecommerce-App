import { useEffect, useRef, useState } from "react";
import api from "../services/api";

const initialMessage = {
  id: 1,
  role: "assistant",
  text: "Hi! Welcome to MiniShop. How can I help you today? You can ask me about products, orders, shipping, returns, or refunds.",
};

export default function ChatSupport() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([initialMessage]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending, isOpen]);

  async function handleSubmit(event) {
    event.preventDefault();
    const message = input.trim();
    if (!message || isSending) return;

    setInput("");
    setMessages((current) => [...current, { id: Date.now(), role: "user", text: message }]);
    setIsSending(true);

    try {
      const response = await api.post("/support/chat", { message });
      setMessages((current) => [
        ...current,
        { id: Date.now() + 1, role: "assistant", text: response.data.answer || "Sorry, I couldn't prepare a response." },
      ]);
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Chat support is temporarily unavailable. Please try again.";
      setMessages((current) => [...current, { id: Date.now() + 1, role: "assistant", text: errorMessage }]);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="minishop-chat-support">
      {isOpen && (
        <section className="minishop-chat-panel" aria-label="MiniShop customer support chat">
          <header className="minishop-chat-header">
            <div className="minishop-chat-avatar">M</div>
            <div className="minishop-chat-heading">
              <strong>MiniShop Support</strong>
              <span><i /> AI shopping assistant</span>
            </div>
            <button className="minishop-chat-close" type="button" onClick={() => setIsOpen(false)} aria-label="Close chat">×</button>
          </header>

          <div className="minishop-chat-messages" aria-live="polite">
            <div className="minishop-chat-date">We're here to help</div>
            {messages.map((item) => (
              <div key={item.id} className={`minishop-chat-message ${item.role === "user" ? "is-user" : "is-assistant"}`}>
                {item.text}
              </div>
            ))}
            {isSending && <div className="minishop-chat-message is-assistant minishop-chat-typing">Thinking...</div>}
            <div ref={bottomRef} />
          </div>

          <form className="minishop-chat-form" onSubmit={handleSubmit}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask us anything..."
              aria-label="Type your question"
              maxLength={1000}
              disabled={isSending}
            />
            <button type="submit" disabled={!input.trim() || isSending} aria-label="Send message">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 21 3l-6.5 18-3.2-7.3L3 11.5Zm8.3 2.2L21 3" /></svg>
            </button>
          </form>
          <p className="minishop-chat-footnote">Powered by MiniShop AI Support</p>
        </section>
      )}

      <button
        type="button"
        className="minishop-chat-launcher"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close customer support chat" : "Open customer support chat"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-9.5A7.5 7.5 0 0 1 10.5 4h2A7.5 7.5 0 0 1 20 11.5Z" /><path d="M8 11h8M8 14.5h5" /></svg>
        )}
        {!isOpen && <span className="minishop-chat-launcher-dot" />}
      </button>
    </div>
  );
}
