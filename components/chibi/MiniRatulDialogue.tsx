"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import {
  GUIDE_NAME,
  getGuideReply,
  guideChat,
  guideChoices,
  type GuideChoiceId,
  type GuideReply,
} from "@/data/guideScripts";

const CHARS_PER_SECOND = 30;
/** Chat context sent to /api/ask: the last N question/answer pairs. */
const MAX_TURNS = 6;
const MAX_ASSISTANT_CHARS = 600;

type ChatMsg = { role: "user" | "assistant"; content: string };
/** Kept for the page session so reopening the box keeps the conversation's context. Only mutated in handlers. */
let chatHistory: ChatMsg[] = [];

type Props = {
  /** Reply shown when the box opens (greeting, résumé note…). Remount (key) to restart. */
  initialReply: GuideReply;
  pathname: string;
  /** Sprite x in px, used to anchor the box on desktop. */
  anchorX: number;
  reducedMotion: boolean;
  onClose: () => void;
  /** True while characters are still being typed (sprite mouth flaps). */
  onTypingChange: (typing: boolean) => void;
  /** Full current line, for the polite live region owned by the floor. */
  onAnnounce: (line: string) => void;
};

const pill =
  "inline-flex items-center rounded-full border border-line bg-surface px-3 py-1.5 text-[12px] leading-none text-ink transition-colors hover:border-line-strong hover:bg-pitch-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export function MiniRatulDialogue({
  initialReply,
  pathname,
  anchorX,
  reducedMotion,
  onClose,
  onTypingChange,
  onAnnounce,
}: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [reply, setReply] = useState<GuideReply>(initialReply);
  const [lineIdx, setLineIdx] = useState(0);
  const [shown, setShown] = useState(0);
  const [question, setQuestion] = useState("");
  const [pending, setPending] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const inputId = useId();
  const counterId = useId();

  const line = reply.lines[lineIdx] ?? "";
  // code points, so emoji never get split mid-surrogate
  const chars = useMemo(() => Array.from(line), [line]);
  const total = chars.length;
  const visible = reducedMotion ? total : Math.min(shown, total);
  const typing = visible < total;
  const isLast = lineIdx >= reply.lines.length - 1;
  const showChoices = !typing && isLast && !reply.ends && !pending;

  /* typewriter: ~30 chars/s */
  useEffect(() => {
    if (!typing) return;
    const id = window.setInterval(() => setShown((s) => s + 1), 1000 / CHARS_PER_SECOND);
    return () => window.clearInterval(id);
  }, [typing, lineIdx, reply]);

  useEffect(() => onTypingChange(typing), [typing, onTypingChange]);
  useEffect(() => () => onTypingChange(false), [onTypingChange]);
  useEffect(() => onAnnounce(line), [line, onAnnounce]);

  /* cancel an in-flight question if the box closes */
  useEffect(() => () => abortRef.current?.abort(), []);

  /* focus the box on open so Enter/Space work immediately */
  useEffect(() => {
    boxRef.current?.focus({ preventScroll: true });
  }, []);

  /* Esc closes only when this box is the topmost overlay: skip if another handler already
     took it, if a modal (e.g. the archive drawer) is open, or if focus is elsewhere on the page. */
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      if (document.querySelector('[aria-modal="true"]')) return;
      const box = boxRef.current;
      const active = document.activeElement;
      const focusInside = !!box && !!active && box.contains(active);
      const focusOnPage = !!active && active !== document.body;
      if (!focusInside && focusOnPage) return;
      e.preventDefault();
      onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  /** Click / Enter: finish the line, then ▼ advance (or close after a farewell). */
  const advance = () => {
    if (typing) {
      setShown(total);
      return;
    }
    if (!isLast) {
      setLineIdx((i) => i + 1);
      setShown(0);
      boxRef.current?.focus({ preventScroll: true }); // the ▼ button unmounts while typing
      return;
    }
    if (reply.ends) onClose();
  };

  const choose = (id: GuideChoiceId) => {
    const next = getGuideReply(id, {
      pathname,
      hash: typeof window === "undefined" ? "" : window.location.hash,
    });
    setReply(next);
    setLineIdx(0);
    setShown(0);
    boxRef.current?.focus({ preventScroll: true });
  };

  const say = (lines: string[]) => {
    setReply({ lines });
    setLineIdx(0);
    setShown(0);
  };

  /** Free-text question → /api/ask; the answer is typed out like any other line. */
  const ask = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = question.trim().slice(0, guideChat.maxChars);
    if (!q || pending) return;
    setQuestion("");
    setPending(true);
    say([guideChat.thinking]);

    // history is whole pairs, so [...pairs, question] is odd-length: slicing keeps it starting with "user"
    const messages: ChatMsg[] = [...chatHistory, { role: "user" as const, content: q }].slice(-(MAX_TURNS * 2 - 1));
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;

    let answer: string = guideChat.networkError;
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages }),
        signal: ctrl.signal,
      });
      const data: unknown = await res.json().catch(() => null);
      const got = data && typeof data === "object" ? (data as { answer?: unknown; offline?: unknown }) : null;
      if (typeof got?.answer === "string" && got.answer.trim()) answer = got.answer.trim();
      if (res.ok && got?.offline !== true && answer !== guideChat.networkError) {
        chatHistory = [...messages, { role: "assistant" as const, content: answer.slice(0, MAX_ASSISTANT_CHARS) }].slice(
          -(MAX_TURNS * 2),
        );
      }
    } catch {
      if (ctrl.signal.aborted) return; // box closed mid-question
    }
    if (abortRef.current === ctrl) abortRef.current = null;
    setPending(false);
    say([answer]);
    inputRef.current?.focus({ preventScroll: true });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return; // let buttons/links handle their own keys
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      advance();
    }
  };

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: reducedMotion ? 0.12 : 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-auto absolute bottom-[calc(100%+10px)] left-2 right-2 md:right-auto md:left-(--mr-anchor) md:w-[400px]"
      style={{ ["--mr-anchor" as string]: `${anchorX}px` }}
    >
      <div
        ref={boxRef}
        role="dialog"
        aria-label={`${GUIDE_NAME} says`}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        className="relative rounded-[14px] border border-line bg-surface px-4 pb-3.5 pt-5 font-mono text-[13px] leading-relaxed text-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        {/* name tag */}
        <span className="absolute -top-3 left-4 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-0.5 text-[11px] font-medium text-pitch">
          <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-pitch" />
          {GUIDE_NAME}
        </span>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialogue"
          className="absolute right-2 top-2 grid size-7 place-items-center rounded-full text-ink-ghost transition-colors hover:bg-surface-sunk hover:text-ink focus-visible:outline-2 focus-visible:outline-focus"
        >
          <span aria-hidden="true">×</span>
        </button>

        {/* full current line for assistive tech (re-readable inside the dialog);
            new lines are also announced via the floor's polite live region */}
        <p className="sr-only">{line}</p>

        {/* typed text (visual only) */}
        <div
          aria-hidden="true"
          onClick={advance}
          className="min-h-[3.4em] cursor-pointer select-none pr-6"
        >
          {chars.slice(0, visible).join("")}
          {typing && <span className="ml-px inline-block h-[1.05em] w-[0.5ch] translate-y-[0.15em] bg-ink/70" />}
        </div>

        {!typing && (!isLast || reply.ends) && (
          <button
            type="button"
            onClick={advance}
            aria-label={isLast ? "Close dialogue" : "Next line"}
            className="ml-auto mt-1 flex h-6 items-center rounded-full px-2 text-[12px] text-pitch focus-visible:outline-2 focus-visible:outline-focus"
          >
            <motion.span
              aria-hidden="true"
              animate={reducedMotion ? undefined : { y: [0, 2.5, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
            >
              ▼
            </motion.span>
          </button>
        )}

        {showChoices && (
          <div className="mt-3 flex flex-col gap-2">
            {reply.links && reply.links.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {reply.links.map((l) =>
                  l.external ? (
                    <a
                      key={l.href}
                      href={l.href}
                      className={`${pill} border-pitch/30 text-pitch`}
                      {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {l.label}
                    </a>
                  ) : l.href.includes("#") && l.href.split("#")[0] === pathname ? (
                    // same-page hash link: a plain <a> fires `hashchange` (Next <Link> pushState does not),
                    // so e.g. the archive drawer opens.
                    <a key={l.href} href={l.href} onClick={onClose} className={`${pill} border-pitch/30 text-pitch`}>
                      {l.label}
                    </a>
                  ) : (
                    <Link key={l.href} href={l.href} onClick={onClose} className={`${pill} border-pitch/30 text-pitch`}>
                      {l.label}
                    </Link>
                  ),
                )}
              </div>
            )}
            <ul className="flex flex-wrap gap-2" aria-label="Ask Ratul">
              {guideChoices.map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => choose(c.id)} className={pill}>
                    <span aria-hidden="true" className="mr-1.5 text-signal">
                      ▸
                    </span>
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {!reply.ends && (
          <form onSubmit={ask} className="mt-3 flex items-center gap-2 border-t border-line pt-3">
            <label htmlFor={inputId} className="sr-only">
              {guideChat.label}
            </label>
            <input
              ref={inputRef}
              id={inputId}
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value.slice(0, guideChat.maxChars))}
              maxLength={guideChat.maxChars}
              placeholder={guideChat.placeholder}
              readOnly={pending}
              aria-busy={pending}
              aria-describedby={question.length >= guideChat.counterFrom ? counterId : undefined}
              autoComplete="off"
              enterKeyHint="send"
              className="min-w-0 flex-1 rounded-full border border-line bg-paper px-3 py-2 text-[12.5px] text-ink placeholder:text-ink-ghost focus-visible:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus"
            />
            {question.length >= guideChat.counterFrom && (
              <span
                id={counterId}
                className={`shrink-0 text-[11px] tabular-nums ${question.length >= guideChat.maxChars ? "text-kurta" : "text-ink-ghost"}`}
              >
                {question.length}/{guideChat.maxChars}
              </span>
            )}
            <button
              type="submit"
              disabled={pending || !question.trim()}
              aria-label="Send question"
              className="shrink-0 rounded-full bg-ink px-3 py-2 text-[12px] leading-none text-paper transition-opacity disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              {pending ? "…" : "send"}
            </button>
          </form>
        )}
      </div>
    </motion.div>
  );
}
