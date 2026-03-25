"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, LoaderCircle, SendHorizontal } from "lucide-react";

const initialMessages = [
  {
    role: "ai",
    text: "Tell me your business type and I will map the best HumanAI setup for you.",
  },
];

export default function ChatWidget() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  async function send() {
    const trimmed = input.trim();

    if (!trimmed || isSending) {
      return;
    }

    const userMessage = { role: "user", text: trimmed };
    const history = messages.map((message) => ({
      role: message.role,
      text: message.text,
    }));

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setError("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmed,
          history,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "The chat request failed.");
      }

      setMessages((current) => [
        ...current,
        { role: "ai", text: data.reply || "No reply returned." },
      ]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The chat request failed.",
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <motion.section
      id="chat"
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
      className="card glow-orange flex h-full flex-col p-6 sm:p-7"
    >
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-orange-300">
            Live AI Chat
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-white">
            OpenAI intake assistant
          </h3>
        </div>
        <div className="rounded-2xl border border-orange-400/25 bg-orange-500/15 p-3 text-orange-200">
          <Bot className="h-5 w-5" />
        </div>
      </div>

      <div className="flex h-[360px] flex-col gap-3 overflow-y-auto rounded-3xl border border-white/8 bg-black/30 p-4">
        <AnimatePresence initial={false}>
          {messages.map((message, index) => (
            <motion.div
              key={`${message.role}-${index}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                message.role === "user"
                  ? "ml-auto bg-orange-500 text-black"
                  : "border border-white/10 bg-white/5 text-zinc-100"
              }`}
            >
              <p
                className={`mb-1 text-[11px] uppercase tracking-[0.24em] ${
                  message.role === "user" ? "text-black/70" : "text-zinc-400"
                }`}
              >
                {message.role === "user" ? "You" : "HumanAI"}
              </p>
              <p>{message.text}</p>
            </motion.div>
          ))}
        </AnimatePresence>

        {isSending ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-[88%] rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-300"
          >
            <div className="flex items-center gap-3">
              <span className="text-zinc-300">HumanAI is typing</span>
              <div className="flex items-center gap-1">
                {[0, 1, 2].map((dot) => (
                  <motion.span
                    key={dot}
                    animate={{ opacity: [0.35, 1, 0.35], y: [0, -2, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.9,
                      delay: dot * 0.12,
                    }}
                    className="h-2 w-2 rounded-full bg-orange-300"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}

        {messages.length === 0 ? (
          <div className="flex flex-1 items-center justify-center text-sm text-zinc-500">
            Start a conversation to see the assistant respond.
          </div>
        ) : null}
      </div>

      {error ? (
        <p className="mt-3 rounded-2xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      ) : null}

      <div className="mt-5 flex gap-3">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              void send();
            }
          }}
          placeholder="Ask about restaurants, ecommerce, CRM, bookings..."
          className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition-colors placeholder:text-zinc-500 focus:border-orange-400/60"
        />
        <motion.button
          type="button"
          onClick={() => void send()}
          disabled={isSending}
          whileHover={{ scale: isSending ? 1 : 1.05 }}
          whileTap={{ scale: isSending ? 1 : 0.98 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="inline-flex items-center justify-center rounded-2xl border border-orange-400/35 bg-orange-500 px-4 text-black disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSending ? (
            <LoaderCircle className="h-5 w-5 animate-spin" />
          ) : (
            <SendHorizontal className="h-5 w-5" />
          )}
        </motion.button>
      </div>
    </motion.section>
  );
}
