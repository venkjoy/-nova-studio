
"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { getReply, greeting, suggestions } from "@/lib/assistant";

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { id: 0, role: "bot", text: greeting },
  ]);

  const nextId = useRef(1);
  const timer = useRef(null);
  const inputRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, typing, open]);

  useEffect(() => {
    if (!open) return;

    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function send(text) {
    const question = text.trim();
    if (!question || typing) return;

    setMessages((prev) => [
      ...prev,
      { id: nextId.current++, role: "user", text: question },
    ]);

    setInput("");
    setTyping(true);

    timer.current = setTimeout(() => {
      const reply = getReply(question);

      setMessages((prev) => [
        ...prev,
        { id: nextId.current++, role: "bot", ...reply },
      ]);

      setTyping(false);
    }, 450);
  }

  function handleSubmit(event) {
    event.preventDefault();
    send(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      {open && (
        <section
          role="dialog"
          aria-label="NOVA assistant"
          className="flex h-[min(72vh,540px)] w-[min(calc(100vw-40px),380px)] flex-col overflow-hidden rounded-3xl border border-white/15 bg-ink-2 shadow-2xl shadow-black/40"
        >
          <header className="flex items-center justify-between border-b border-white/10 bg-ink-3 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-flame text-ink">
                <Sparkles size={18} />
              </span>

              <div>
                <p className="font-display text-base font-semibold leading-tight">
                  NOVA assistant
                </p>
                <p className="text-xs text-mist">
                  Answers instantly, no sign-up
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-full p-1.5 text-mist hover:text-cream"
            >
              <X size={20} />
            </button>
          </header>

          <div
            role="log"
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                    message.role === "user"
                      ? "rounded-br-md bg-flame text-ink"
                      : "rounded-bl-md bg-white/10 text-cream"
                  }`}
                >
                  <p>{message.text}</p>

                  {message.link && (
                    <a
                      href={message.link.href}
                      onClick={() => setOpen(false)}
                      className="mt-2 inline-block font-semibold text-lilac underline underline-offset-4 hover:text-cream"
                    >
                      {message.link.label}
                    </a>
                  )}
                </div>
              </div>
            ))}

            {typing && (
              <div
                className="flex justify-start"
                aria-label="Assistant is typing"
              >
                <div className="flex gap-1.5 rounded-2xl rounded-bl-md bg-white/10 px-4 py-4">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-mist" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-mist [animation-delay:120ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-mist [animation-delay:240ms]" />
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          <div className="flex gap-2 overflow-x-auto px-4 pb-3">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => send(suggestion)}
                className="shrink-0 rounded-full border border-white/20 px-3 py-1.5 text-xs text-mist transition-colors hover:border-flame hover:text-cream"
              >
                {suggestion}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex gap-2 border-t border-white/10 p-3"
          >
            <label htmlFor="chat-input" className="sr-only">
              Ask a question
            </label>

            <input
              id="chat-input"
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about NOVA..."
              autoComplete="off"
              className="min-w-0 flex-1 rounded-full border border-white/15 bg-ink px-4 py-2.5 text-sm placeholder:text-mist/50 focus:border-flame focus:outline-none"
            />

            <button
              type="submit"
              aria-label="Send message"
              disabled={!input.trim() || typing}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-flame text-ink transition-opacity disabled:opacity-50"
            >
              <Send size={17} />
            </button>
          </form>
        </section>
      )}

      {/* Floating Assistant Button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close assistant" : "Open assistant"}
        aria-expanded={open}
        className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-flame px-5 text-ink shadow-xl shadow-black/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
      >
        {open ? (
          <X size={24} />
        ) : (
          <>
            <MessageCircle size={22} />

            <span className="text-sm font-semibold">
              Assistant
            </span>

         
          </>
        )}
      </button>
    </div>
  );
}
