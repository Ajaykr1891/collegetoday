"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { Bot, Send, X } from "lucide-react";
import type { BotReply, ChatLink } from "@/lib/chat/engine";

type Engine = typeof import("@/lib/chat/engine");
type Message = { id: number; from: "user"; text: string } | { id: number; from: "bot"; reply: BotReply };

const linkClass =
  "inline-flex min-h-11 items-center rounded-full border border-navy-900/20 bg-white px-4 py-2 text-sm font-semibold text-navy-900 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white";

function ReplyLink({ link }: { link: ChatLink }) {
  if (link.external) {
    return (
      <a href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={linkClass}>
        {link.label}
      </a>
    );
  }
  return <Link href={link.href} className={linkClass}>{link.label}</Link>;
}

/**
 * The free "Smart Guide" chat. It answers from this website's own information and runs entirely in the
 * visitor's browser: nothing typed here is saved or sent anywhere. The answering code loads only when the
 * chat is first opened, so it adds nothing to normal page loads.
 */
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const engine = useRef<Engine | null>(null);
  const nextId = useRef(1);
  const launcher = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const load = useCallback(async () => {
    if (!engine.current) engine.current = await import("@/lib/chat/engine");
    return engine.current;
  }, []);

  const toggle = async () => {
    const next = !open;
    setOpen(next);
    if (next && messages.length === 0) {
      const e = await load();
      setMessages([{ id: nextId.current++, from: "bot", reply: e.welcome() }]);
    }
  };

  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);

  // Keep the newest message in view.
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages]);

  const close = () => {
    setOpen(false);
    launcher.current?.focus();
  };

  async function send(text: string) {
    const clean = text.trim();
    if (!clean) return;
    const e = await load();
    setMessages((m) => [...m, { id: nextId.current++, from: "user", text: clean.slice(0, 300) }, { id: nextId.current++, from: "bot", reply: e.answer(clean) }]);
    setInput("");
  }

  const lastBotId = [...messages].reverse().find((m) => m.from === "bot")?.id;

  return (
    <>
      {open && (
        <section
          id={panelId}
          role="dialog"
          aria-label="College Today guide chat"
          onKeyDown={(e) => { if (e.key === "Escape") close(); }}
          className="fixed bottom-24 left-4 right-4 z-40 flex max-h-[min(36rem,calc(100dvh-8rem))] flex-col overflow-hidden rounded-3xl bg-navy-50 shadow-lift ring-1 ring-navy-900/10 sm:right-auto sm:w-[24rem]"
        >
          <header className="flex items-start justify-between gap-3 bg-navy-900 px-5 py-4 text-white">
            <div>
              <h2 className="font-display text-lg leading-tight">College Guide</h2>
              <p className="mt-1 text-xs leading-relaxed text-navy-100">
                Automated guide, not a person. Please do not share phone numbers, Aadhaar, OTPs or passwords here. Nothing you type is saved.
              </p>
            </div>
            <button type="button" onClick={close} aria-label="Close chat" className="-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-white/10">
              <X className="h-5 w-5" aria-hidden />
            </button>
          </header>

          <div ref={log} role="log" aria-live="polite" aria-relevant="additions" aria-label="Conversation" className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {messages.map((m) =>
              m.from === "user" ? (
                <div key={m.id} className="flex justify-end">
                  <p className="max-w-[85%] break-words rounded-2xl rounded-br-md bg-navy-900 px-4 py-2.5 text-sm text-white">{m.text}</p>
                </div>
              ) : (
                <div key={m.id} className="max-w-[92%] space-y-3">
                  <p className="break-words rounded-2xl rounded-bl-md bg-white px-4 py-3 text-sm leading-relaxed text-navy-900 shadow-card">{m.reply.text}</p>
                  {m.reply.links.length > 0 && (
                    <div className="flex flex-wrap gap-2">{m.reply.links.map((l) => <ReplyLink key={l.href + l.label} link={l} />)}</div>
                  )}
                  {m.id === lastBotId && m.reply.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-2" aria-label="Suggested questions">
                      {m.reply.suggestions.map((s) => (
                        <button key={s} type="button" onClick={() => send(s)} className="min-h-11 rounded-full bg-navy-100 px-4 py-2 text-left text-sm font-semibold text-navy-900 hover:bg-navy-200">
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ),
            )}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); void send(input); }} className="flex items-center gap-2 border-t border-navy-100 bg-white p-3">
            <label htmlFor={`${panelId}-input`} className="sr-only">Type your question</label>
            <input
              ref={field}
              id={`${panelId}-input`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={300}
              autoComplete="off"
              placeholder="Ask about admission, courses, exams…"
              className="min-h-11 w-full rounded-full border border-navy-200 bg-navy-50 px-4 text-sm text-navy-900 placeholder:text-navy-500 focus:border-navy-500 focus:outline-none focus:ring-4 focus:ring-navy-500/15"
            />
            <button type="submit" aria-label="Send question" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-saffron-500 text-navy-950 transition hover:bg-saffron-400">
              <Send className="h-5 w-5" aria-hidden />
            </button>
          </form>
        </section>
      )}

      <button
        ref={launcher}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={open ? "Close College Today guide chat" : "Open College Today guide chat"}
        data-floating
        className={clsx(
          "fixed bottom-5 left-5 z-40 flex h-14 items-center justify-center gap-2 rounded-full bg-navy-900 px-4 text-white shadow-lg shadow-black/20 transition hover:bg-navy-700 sm:px-5",
        )}
      >
        <Bot className="h-6 w-6" aria-hidden />
        <span className="hidden text-sm font-bold sm:inline">Ask the guide</span>
      </button>
    </>
  );
}
