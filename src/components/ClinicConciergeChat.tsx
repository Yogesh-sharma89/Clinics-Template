import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUp,
  Globe,
  Phone,
  RotateCcw,
  Square,
  X,
} from "lucide-react";
import type { ClinicConfig } from "../data/clinics";
import { ConciergeEmblem, WhatsAppIcon } from "./Icons";

interface ClinicConciergeChatProps {
  clinicData: ClinicConfig;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  isError?: boolean;
  showDirectActions?: boolean;
}

const WHATSAPP_NUMBER = "918930554095";

const QUICK_PROMPTS = [
  {
    label: "Available & busy slots",
    text: "What slots are available today, which hours are usually busy, and how can I book?",
  },
  {
    label: "Help choose a treatment",
    text: "Help me choose the right treatment and share pre-consultation requirements.",
  },
  {
    label: "Doctor & clinic details",
    text: "Tell me about the lead doctor, clinic sterilization standards, and nearby partner clinics.",
  },
  {
    label: "हिंदी / Hinglish",
    text: "Namaste! Mujhe daant me sensitivity hai—kaunsa treatment sahi rahega aur aaj shaam slot mil jayega?",
  },
];

/** Safely renders minimal markdown (bold + bullets + paragraphs) without raw HTML injection */
function FormattedMessageText({ text }: { text: string }) {
  const lines = text.split("\n");

  const renderInlineBold = (line: string, lineIdx: number) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
        return (
          <strong key={`${lineIdx}-${idx}`} className="font-semibold text-[#0E171A]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={`${lineIdx}-${idx}`}>{part}</React.Fragment>;
    });
  };

  return (
    <div className="space-y-1.5">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1" />;

        if (line.startsWith("- ") || line.startsWith("• ") || line.startsWith("* ")) {
          const itemText = line.replace(/^[-•*]\s+/, "");
          return (
            <div key={idx} className="flex items-start gap-2">
              <span
                className="text-[#B89342] mt-[3px] shrink-0 text-[11px]"
                aria-hidden="true"
              >
                ◆
              </span>
              <span className="flex-1">{renderInlineBold(itemText, idx)}</span>
            </div>
          );
        }

        return <p key={idx}>{renderInlineBold(line, idx)}</p>;
      })}
    </div>
  );
}

export function ClinicConciergeChat({ clinicData }: ClinicConciergeChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  const welcomeMessage = useMemo<ChatMessage>(
    () => ({
      id: `welcome-${clinicData.slug}`,
      role: "assistant",
      content: `Welcome to **${clinicData.clinic}**. I can help you compare treatments, check available & busy OPD slots, prepare for your visit, or answer questions about **${clinicData.doctor}** and our clinics—in **any language** you prefer.`,
      showDirectActions: true,
    }),
    [clinicData.clinic, clinicData.doctor, clinicData.slug]
  );

  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);

  const scrollAreaRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Keep welcome message synced if clinic changes
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id.startsWith("welcome-")) {
        return [welcomeMessage];
      }
      return prev;
    });
  }, [welcomeMessage]);

  // Smooth auto-scroll on new tokens
  useEffect(() => {
    if (!isOpen || !scrollAreaRef.current) return;
    scrollAreaRef.current.scrollTo({
      top: scrollAreaRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isOpen]);

  // Focus input when opened + Escape key to close
  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  // Cleanup any in-flight stream on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const buildWhatsAppUrl = (contextText?: string) => {
    const baseText = contextText
      ? `Hello ${clinicData.clinic} (${clinicData.area}), I just spoke with your online concierge regarding: "${contextText.slice(
          0,
          140
        )}". I would like to book an appointment.`
      : `Hello ${clinicData.clinic} (${clinicData.area}), I would like to check available slots and book a consultation.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(baseText)}`;
  };

  const handleStopStream = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);
  };

  const handleReset = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);
    setMessages([welcomeMessage]);
    setInput("");
  };

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isStreaming) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const assistantId = `assistant-${Date.now() + 1}`;
    const placeholderAssistant: ChatMessage = {
      id: assistantId,
      role: "assistant",
      content: "",
      showDirectActions: true,
    };

    const historyForApi = [
      ...messages.filter((m) => !m.id.startsWith("welcome-") && !m.isError),
      userMsg,
    ].map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg, placeholderAssistant]);
    setInput("");
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch("/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clinicSlug: clinicData.slug,
          messages: historyForApi,
        }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        let errorMsg =
          "I could not connect to the concierge right now. Please tap WhatsApp or Call below for immediate assistance.";
        try {
          const errData = (await response.json()) as { error?: string };
          if (errData?.error) errorMsg = errData.error;
        } catch {
          // fallback error message
        }
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? { ...m, content: errorMsg, isError: true, showDirectActions: true }
              : m
          )
        );
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let sseBuffer = "";
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        sseBuffer += decoder.decode(value, { stream: true });
        const events = sseBuffer.split("\n\n");
        sseBuffer = events.pop() || "";

        for (const event of events) {
          const dataLine = event
            .split("\n")
            .find((line) => line.startsWith("data: "));
          if (!dataLine) continue;

          try {
            const payload = JSON.parse(dataLine.slice(6)) as {
              text?: string;
              done?: boolean;
              error?: string;
            };

            if (payload.error) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? {
                        ...m,
                        content: payload.error || "Connection interrupted.",
                        isError: true,
                        showDirectActions: true,
                      }
                    : m
                )
              );
              return;
            }

            if (payload.text) {
              accumulated += payload.text;
              const snapshot = accumulated;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId ? { ...m, content: snapshot } : m
                )
              );
            }
          } catch {
            // ignore malformed SSE chunk
          }
        }
      }

      if (!accumulated.trim()) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content:
                    "How may I help with your dental consultation, available slots, or treatment questions? You can also reach our desk instantly via WhatsApp or Call below.",
                }
              : m
          )
        );
      }
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                content:
                  "A brief network interruption occurred. Please try again, or tap WhatsApp / Call below to reach the clinic directly.",
                isError: true,
                showDirectActions: true,
              }
            : m
        )
      );
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const latestUserQuestion = useMemo(() => {
    const userMsgs = messages.filter((m) => m.role === "user");
    return userMsgs.length > 0 ? userMsgs[userMsgs.length - 1].content : undefined;
  }, [messages]);

  return (
    <div className="fixed bottom-[76px] right-4 md:bottom-5 md:right-5 z-50 flex flex-col items-end">
      {/* Expanded Glassmorphic Concierge Window */}
      {isOpen && (
        <section
          role="dialog"
          aria-label={`${clinicData.clinic} Clinical Concierge Chat`}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[404px] h-[min(600px,calc(100dvh-10.5rem))] md:h-[min(630px,calc(100dvh-7.5rem))] rounded-[26px] overflow-hidden flex flex-col bg-[#FBF9F5]/92 backdrop-blur-2xl border border-[#0E171A]/12 shadow-[0_28px_70px_-18px_rgba(14,23,26,0.28)]"
        >
          {/* Obsidian & Champagne Brass Header */}
          <div className="bg-[#0E171A] text-[#FBF9F5] px-5 py-4 border-b border-[#B89342]/30 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-white/[0.06] border border-[#B89342]/45 flex items-center justify-center shrink-0">
                <ConciergeEmblem className="w-6 h-6 text-[#FBF9F5]" />
              </div>
              <div className="min-w-0">
                <h3 className="font-editorial text-[20px] font-semibold tracking-[-0.01em] leading-tight text-white truncate">
                  Clinical Concierge
                </h3>
                <p className="mt-0.5 flex items-center gap-1.5 text-[10px] tracking-[0.14em] uppercase text-[#D4B46A] truncate">
                  <Globe className="w-3 h-3 shrink-0" />
                  <span className="truncate">
                    Any Language • {clinicData.area}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title="Start fresh conversation"
                aria-label="Reset conversation"
                className="w-9 h-9 rounded-full text-white/65 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close concierge chat"
                className="w-10 h-10 rounded-full text-white/75 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Direct WhatsApp & Call Strip right inside the Chat */}
          <div className="px-4 py-2.5 bg-white/80 border-b border-[#0E171A]/[0.07] flex items-center justify-between gap-2 shrink-0">
            <a
              href={buildWhatsAppUrl(latestUserQuestion)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-h-[38px] px-3 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-white text-[12px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shadow-xs"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Book on WhatsApp</span>
            </a>
            <a
              href={`tel:+${clinicData.phone}`}
              className="flex-1 min-h-[38px] px-3 rounded-full border border-[#0E171A]/14 bg-[#FBF9F5] hover:border-[#0F3D3E] text-[#0E171A] text-[12px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#0F3D3E] shrink-0" />
              <span>Call Clinic</span>
            </a>
          </div>

          {/* Messages Viewport */}
          <div
            ref={scrollAreaRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scroll-smooth"
          >
            {messages.map((msg, idx) => {
              const isUser = msg.role === "user";
              const isCurrentlyStreamingBubble =
                isStreaming && !isUser && idx === messages.length - 1;

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    isUser ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-[13.5px] leading-[1.6] ${
                      isUser
                        ? "bg-[#0F3D3E] text-[#FBF9F5] rounded-br-sm shadow-[0_6px_18px_rgba(15,61,62,0.16)]"
                        : msg.isError
                        ? "bg-amber-50/90 text-[#0E171A] border border-amber-200/80 rounded-bl-sm"
                        : "bg-white/90 text-[#0E171A]/85 border border-[#0E171A]/[0.08] rounded-bl-sm shadow-[0_4px_16px_rgba(14,23,26,0.04)]"
                    }`}
                  >
                    {isUser ? (
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    ) : msg.content ? (
                      <div>
                        <FormattedMessageText text={msg.content} />
                        {isCurrentlyStreamingBubble && (
                          <span
                            aria-hidden="true"
                            className="inline-block w-1.5 h-3.5 ml-1 align-middle bg-[#B89342] animate-pulse rounded-xs"
                          />
                        )}
                      </div>
                    ) : (
                      /* Refined Swiss typing cadence */
                      <div
                        className="flex items-center gap-1.5 py-1"
                        aria-label="Concierge is typing"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B89342] animate-bounce [animation-delay:-0.25s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0F3D3E]/70 animate-bounce [animation-delay:-0.12s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B89342] animate-bounce" />
                      </div>
                    )}
                  </div>

                  {/* Inline WhatsApp & Call quick pills after finished assistant replies */}
                  {!isUser &&
                    msg.showDirectActions &&
                    !isCurrentlyStreamingBubble &&
                    idx > 0 && (
                      <div className="mt-2 flex flex-wrap items-center gap-2 pl-1">
                        <a
                          href={buildWhatsAppUrl(latestUserQuestion)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#22C55E]/12 hover:bg-[#22C55E] text-[#15803D] hover:text-white border border-[#22C55E]/30 text-[11px] font-medium transition-colors"
                        >
                          <WhatsAppIcon className="w-3 h-3 shrink-0" />
                          WhatsApp to Book
                        </a>
                        <a
                          href={`tel:+${clinicData.phone}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:border-[#0F3D3E] text-[#0E171A]/80 hover:text-[#0F3D3E] border border-[#0E171A]/12 text-[11px] font-medium transition-colors tabular-nums"
                        >
                          <Phone className="w-3 h-3 text-[#0F3D3E] shrink-0" />
                          {clinicData.displayPhone}
                        </a>
                      </div>
                    )}
                </div>
              );
            })}

            {/* Quick Starter Prompts on Initial Open */}
            {messages.length === 1 && !isStreaming && (
              <div className="pt-1 space-y-2">
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#0E171A]/45 font-semibold px-1">
                  Suggested Questions
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_PROMPTS.map((qp) => (
                    <button
                      key={qp.label}
                      type="button"
                      onClick={() => sendMessage(qp.text)}
                      className="min-h-[36px] px-3.5 py-1.5 rounded-full bg-white/85 hover:bg-[#0F3D3E] hover:text-[#FBF9F5] text-[#0E171A]/80 border border-[#0E171A]/10 hover:border-[#0F3D3E] text-[12px] font-medium text-left transition-all duration-200"
                    >
                      {qp.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Multilingual Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white/85 border-t border-[#0E171A]/[0.08] shrink-0"
          >
            <div className="flex items-center gap-2 rounded-full bg-[#FBF9F5] border border-[#0E171A]/12 focus-within:border-[#0F3D3E] focus-within:ring-2 focus-within:ring-[#0F3D3E]/15 pl-4 pr-1.5 py-1.5 transition-all">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask in any language (English, हिंदी, Hinglish)..."
                aria-label="Ask the dental concierge in any language"
                className="flex-1 min-w-0 bg-transparent text-[13.5px] text-[#0E171A] placeholder:text-[#0E171A]/45 focus:outline-none"
              />
              {isStreaming ? (
                <button
                  type="button"
                  onClick={handleStopStream}
                  aria-label="Stop generating response"
                  className="w-10 h-10 rounded-full bg-[#0E171A] text-white flex items-center justify-center shrink-0 hover:bg-[#0F3D3E] transition-colors"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="w-10 h-10 rounded-full bg-[#0F3D3E] disabled:bg-[#0E171A]/15 disabled:text-[#0E171A]/35 text-[#FBF9F5] flex items-center justify-center shrink-0 hover:bg-[#0B2E2F] transition-colors"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>
        </section>
      )}

      {/* Bespoke Frosted Luxury Launcher Pill / Medallion */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close Dental Concierge" : "Open Dental Concierge"}
        className="group inline-flex items-center gap-2.5 h-13 sm:h-14 pl-2.5 pr-4 sm:pr-5 rounded-full bg-[#0E171A] hover:bg-[#0F3D3E] text-[#FBF9F5] border border-[#B89342]/45 shadow-[0_16px_40px_rgba(14,23,26,0.28)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89342]"
      >
        <span className="w-9 h-9 rounded-full bg-white/[0.08] border border-[#B89342]/40 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
          {isOpen ? (
            <X className="w-4 h-4 text-[#D4B46A]" />
          ) : (
            <ConciergeEmblem className="w-6 h-6 text-[#FBF9F5]" />
          )}
        </span>
        <span className="text-left leading-tight">
          <span className="block font-editorial text-[16px] font-semibold tracking-[0.01em] text-white whitespace-nowrap">
            {isOpen ? "Close Concierge" : "Dental Concierge"}
          </span>
          {!isOpen && (
            <span className="hidden sm:block text-[10px] tracking-[0.14em] uppercase text-[#D4B46A] whitespace-nowrap">
              Slots • Treatments • Any Language
            </span>
          )}
        </span>
      </button>
    </div>
  );
}
