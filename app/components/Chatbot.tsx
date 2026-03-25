"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot } from "lucide-react";

interface Message {
  role: "user" | "bot";
  content: string;
}

const QUICK_QUESTIONS = [
  "Who are you?",
  "What are your skills?",
  "Tell me about your projects",
  "Your experience?",
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      content:
        "👋 Hi! I'm Namitha's AI assistant. Ask me about her skills, projects, or experience!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "bot", content: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "bot", content: "Sorry, I couldn't connect. Try again!" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300"
        style={{
          background: "linear-gradient(135deg, #7C3AED, #8B5CF6)",
          boxShadow: "0 0 30px rgba(124,58,237,0.5)",
          animation: open ? "none" : "pulse-glow 3s ease-in-out infinite",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={open ? "close" : "open"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {open ? <X size={20} /> : <MessageCircle size={20} />}
          </motion.div>
        </AnimatePresence>
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-24 right-6 z-50 w-80 md:w-96 rounded-2xl overflow-hidden flex flex-col"
            style={{
              background: "#0d0d12",
              border: "1px solid rgba(139,92,246,0.3)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.6), 0 0 60px rgba(124,58,237,0.2)",
              height: "480px",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 px-4 py-3.5"
              style={{
                background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(139,92,246,0.2))",
                borderBottom: "1px solid rgba(139,92,246,0.2)",
              }}
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(124,58,237,0.4)" }}
              >
                <Bot size={16} className="text-purple-300" />
              </div>
              <div>
                <div
                  className="text-white text-sm font-semibold"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  Namitha&apos;s Assistant
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span
                    className="text-xs text-gray-400"
                    style={{ fontFamily: "DM Sans, sans-serif" }}
                  >
                    Online
                  </span>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className="max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed"
                    style={{
                      background:
                        msg.role === "user"
                          ? "linear-gradient(135deg, #7C3AED, #8B5CF6)"
                          : "rgba(124,58,237,0.1)",
                      border:
                        msg.role === "bot" ? "1px solid rgba(139,92,246,0.2)" : "none",
                      color: "#f0f0f5",
                      fontFamily: "DM Sans, sans-serif",
                      borderRadius:
                        msg.role === "user"
                          ? "18px 18px 4px 18px"
                          : "18px 18px 18px 4px",
                    }}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div
                    className="px-4 py-3 rounded-2xl"
                    style={{
                      background: "rgba(124,58,237,0.1)",
                      border: "1px solid rgba(139,92,246,0.2)",
                    }}
                  >
                    <div className="flex gap-1">
                      {[0, 1, 2].map((d) => (
                        <motion.div
                          key={d}
                          animate={{ y: [0, -6, 0] }}
                          transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }}
                          className="w-2 h-2 rounded-full bg-purple-500"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick questions */}
            {messages.length <= 2 && (
              <div className="px-3 pb-2 flex flex-wrap gap-1.5">
                {QUICK_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="text-xs px-2.5 py-1 rounded-lg text-purple-300 hover:text-white transition-colors"
                    style={{
                      background: "rgba(124,58,237,0.1)",
                      border: "1px solid rgba(139,92,246,0.25)",
                      fontFamily: "DM Sans, sans-serif",
                    }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div
              className="flex gap-2 p-3"
              style={{ borderTop: "1px solid rgba(139,92,246,0.15)" }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                placeholder="Ask me anything..."
                className="flex-1 text-sm text-white placeholder-gray-600 rounded-xl px-3.5 py-2.5"
                style={{
                  background: "rgba(124,58,237,0.08)",
                  border: "1px solid rgba(139,92,246,0.2)",
                  fontFamily: "DM Sans, sans-serif",
                  outline: "none",
                }}
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || loading}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white disabled:opacity-40 transition-all duration-200"
                style={{ background: "linear-gradient(135deg, #7C3AED, #8B5CF6)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.boxShadow = "0 0 16px rgba(124,58,237,0.5)")
                }
                onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
              >
                <Send size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
