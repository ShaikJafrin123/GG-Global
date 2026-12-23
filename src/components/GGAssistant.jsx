import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CloseIcon from '@mui/icons-material/Close';
import RemoveIcon from '@mui/icons-material/Remove';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import {
  QUICK_TOPICS,
  WELCOME_MESSAGE,
  getAssistantResponse,
} from '../services/ggAssistantService';
import { EASE_EXPO } from './MotionPrimitives';

const EMAIL = 'business@ggglobal.in';

function renderMessageText(text) {
  const parts = text.split(EMAIL);
  if (parts.length === 1) return text;
  return parts.map((part, idx) => (
    <span key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <a
          href={`mailto:${EMAIL}`}
          className="font-semibold text-accent underline decoration-accent/40 underline-offset-2 transition-colors hover:text-navy"
        >
          {EMAIL}
        </a>
      )}
    </span>
  ));
}

function createInitialMessages() {
  return [
    {
      id: 'welcome',
      role: 'assistant',
      text: WELCOME_MESSAGE,
    },
  ];
}

export default function GGAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState(createInitialMessages);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, open, isSending]);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 180);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [open]);

  const sendMessage = async (rawText) => {
    const trimmed = rawText.trim();
    if (!trimmed || isSending) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsSending(true);

    try {
      const reply = await getAssistantResponse(trimmed, messages);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: reply,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: `Sorry, I couldn't process that right now. Please reach our team directly at ${EMAIL}.`,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[1200] flex flex-col items-end sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            key="gg-assistant-panel"
            aria-label="GG Assistant chat window"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.28, ease: EASE_EXPO }}
            className="mb-3 flex h-[min(500px,calc(100vh-14.5rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-white/15 bg-white shadow-lift sm:w-[390px] xl:h-[min(520px,calc(100vh-12rem))]"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 bg-navy px-5 py-4 text-white">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-white shadow-[0_0_16px_rgba(37,99,235,0.45)]">
                  <AutoAwesomeIcon sx={{ fontSize: 19 }} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
                    />
                    <h2 className="truncate font-display text-sm font-bold tracking-[0.06em] text-white">
                      GG ASSISTANT
                    </h2>
                  </div>
                  <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-blue-200/70">
                    Automated Guide
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Minimize GG Assistant"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-blue-100/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <RemoveIcon sx={{ fontSize: 18 }} />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close GG Assistant"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-blue-100/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <CloseIcon sx={{ fontSize: 18 }} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              data-lenis-prevent
              className="flex-1 space-y-3 overflow-y-auto bg-canvas px-4 py-4"
            >
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-[13.5px] leading-relaxed ${
                        isUser
                          ? 'rounded-br-md bg-accent text-white'
                          : 'rounded-bl-md border border-hairline bg-white text-ink shadow-sm'
                      }`}
                    >
                      {isUser ? msg.text : renderMessageText(msg.text)}
                    </div>
                  </div>
                );
              })}

              {messages.length === 1 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {QUICK_TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => sendMessage(topic)}
                      className="rounded-full border border-hairline bg-white px-3 py-1.5 text-[12px] font-medium text-navy transition-colors hover:border-accent/40 hover:bg-blue-50 hover:text-accent"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              )}

              {isSending && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-hairline bg-white px-4 py-3 shadow-sm">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent/70 [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent/70 [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent/70" />
                  </div>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex shrink-0 items-center gap-2 border-t border-hairline bg-white px-3.5 py-3"
            >
              <input
                ref={inputRef}
                id="gg-assistant-input"
                name="gg-assistant-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about GG Global..."
                aria-label="Type your message"
                className="min-w-0 flex-1 rounded-full border border-hairline bg-canvas px-4 py-2.5 text-[13.5px] text-ink placeholder:text-muted focus:border-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/15"
              />
              <button
                type="submit"
                disabled={!input.trim() || isSending}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <SendRoundedIcon sx={{ fontSize: 18 }} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Launcher Pill */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close GG Assistant' : 'Open GG Assistant'}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="group flex items-center gap-3 rounded-full border border-white/15 bg-navy py-1.5 pl-4 pr-1.5 text-white shadow-[0_14px_34px_-10px_rgba(10,26,51,0.55)] transition-colors hover:bg-navy-2"
      >
        <span className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span
              aria-hidden="true"
              className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60"
            />
            <span
              aria-hidden="true"
              className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.95)]"
            />
          </span>
          <span className="font-display text-[12px] font-bold uppercase tracking-[0.12em] text-white sm:text-[12.5px]">
            GG ASSISTANT
          </span>
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white shadow-[0_4px_14px_rgba(37,99,235,0.45)] transition-colors group-hover:bg-[#1D4ED8]">
          {open ? (
            <CloseIcon sx={{ fontSize: 19 }} />
          ) : (
            <AutoAwesomeIcon sx={{ fontSize: 19 }} />
          )}
        </span>
      </motion.button>
    </div>
  );
}
