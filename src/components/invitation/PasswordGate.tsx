"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { easeSmooth } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Status = "idle" | "checking" | "denied" | "granted";

function LockMark({ status }: { status: Status }) {
  const granted = status === "granted";
  const denied = status === "denied";
  const checking = status === "checking";

  return (
    <div className="relative mx-auto h-[168px] w-[168px] sm:h-[188px] sm:w-[188px]">
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 35% 28%, #f6e3a6 0%, #d4af37 42%, #7a5a1a 100%)",
          boxShadow: granted
            ? "0 0 70px 22px rgba(240,213,138,0.55), inset 0 2px 8px rgba(255,255,255,0.55)"
            : "0 18px 40px rgba(0,0,0,0.55), inset 0 2px 8px rgba(255,255,255,0.45)",
        }}
        animate={
          denied
            ? { rotate: [0, -12, 10, -7, 4, 0] }
            : granted
              ? { scale: [1, 1.08, 1] }
              : checking
                ? { scale: [1, 1.03, 1] }
                : { rotate: 0, scale: 1 }
        }
        transition={{
          duration: denied ? 0.55 : checking ? 1.2 : 0.9,
          repeat: checking ? Infinity : 0,
          ease: "easeInOut",
        }}
      />
      <div className="absolute inset-[10px] rounded-full border border-[#fff1c4]/50" />
      <div className="absolute inset-[18px] rounded-full border border-[#2a1a0c]/25" />

      {/* shackle */}
      <motion.svg
        viewBox="0 0 64 40"
        className="absolute left-1/2 top-[18%] h-12 w-16 -translate-x-1/2 sm:h-14 sm:w-[72px]"
        initial={false}
        animate={
          granted
            ? { y: -18, rotate: -18, opacity: 1 }
            : { y: 0, rotate: 0, opacity: 1 }
        }
        transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1], delay: granted ? 0.1 : 0 }}
      >
        <path
          d="M16 34 V18 C16 8 24 2 32 2 C40 2 48 8 48 18 V34"
          fill="none"
          stroke="#2a1a0c"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M16 34 V18 C16 8 24 2 32 2 C40 2 48 8 48 18 V34"
          fill="none"
          stroke="#f6e3a6"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.85"
        />
      </motion.svg>

      {/* body */}
      <div className="absolute inset-x-[28%] bottom-[22%] top-[42%] rounded-[18px] bg-[#2a1a0c] shadow-[inset_0_2px_0_rgba(255,255,255,0.08)]">
        <motion.div
          className="absolute left-1/2 top-[38%] h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#f0d58a]"
          animate={granted ? { scale: [1, 1.35, 1], opacity: [0.7, 1, 0.85] } : { scale: 1 }}
          transition={{ duration: 0.8 }}
        />
        <div className="absolute left-1/2 top-[52%] h-5 w-[3px] -translate-x-1/2 rounded-full bg-[#f0d58a]/70" />
      </div>

      <AnimatePresence>
        {granted ? (
          <>
            <motion.span
              key="burst"
              className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,246,214,0.95),rgba(240,213,138,0.45)_40%,transparent_70%)]"
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 9, opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.35 }}
            />
            {[0, 1].map((i) => (
              <motion.span
                key={`ring-${i}`}
                className="pointer-events-none absolute inset-4 rounded-full border border-[#f0d58a]"
                initial={{ scale: 1, opacity: 0.9 }}
                animate={{ scale: 3 + i, opacity: 0 }}
                transition={{ duration: 1.3, delay: 0.3 + i * 0.15, ease: "easeOut" }}
              />
            ))}
          </>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function PasswordGate({ onEnter }: { onEnter: () => void }) {
  const reduce = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const onEnterRef = useRef(onEnter);
  onEnterRef.current = onEnter;

  useEffect(() => {
    const t = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 700);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (status !== "granted") return;
    const t = window.setTimeout(() => onEnterRef.current(), reduce ? 700 : 2100);
    return () => window.clearTimeout(t);
  }, [status, reduce]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!value.trim() || status === "checking" || status === "granted") return;
    setStatus("checking");
    const ok = await fetch("/api/obinasom/access", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: value }),
    })
      .then((r) => r.ok)
      .catch(() => false);

    if (ok) {
      inputRef.current?.blur();
      setStatus("granted");
      return;
    }
    setStatus("denied");
    window.setTimeout(() => {
      setValue("");
      setStatus("idle");
      inputRef.current?.focus();
    }, 700);
  };

  const granted = status === "granted";
  const denied = status === "denied";

  return (
    <motion.div
      className="fixed inset-0 z-[200] overflow-hidden"
      exit={{ pointerEvents: "none" }}
      transition={{ duration: 1.4 }}
      role="dialog"
      aria-modal="true"
      aria-label="Enter password"
    >
      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 border-r border-[#d4af37]/55"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 100% 45%, #3d2817 0%, #24170d 55%, #120b06 100%)",
        }}
        exit={{ x: "-102%" }}
        transition={{ duration: reduce ? 0.45 : 1.5, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 border-l border-[#d4af37]/55"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 0% 45%, #3d2817 0%, #24170d 55%, #120b06 100%)",
        }}
        exit={{ x: "102%" }}
        transition={{ duration: reduce ? 0.45 : 1.5, ease: [0.76, 0, 0.24, 1] }}
      />

      <motion.div
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[#fff6d6]"
        initial={{ opacity: 0 }}
        animate={
          granted
            ? { opacity: [0, 1, 1], boxShadow: "0 0 80px 28px rgba(240,213,138,0.55)" }
            : { opacity: 0 }
        }
        exit={{ opacity: 0, scaleX: 40 }}
        transition={{ duration: granted ? 1.1 : 0.7, delay: granted ? 0.9 : 0 }}
      />

      <motion.div
        className="relative flex h-full flex-col items-center justify-center px-6"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 1.06, filter: "blur(6px)" }}
        transition={{ duration: 0.9, ease: easeSmooth }}
      >
        <LockMark status={status} />

        <AnimatePresence mode="wait">
          {granted ? null : (
            <motion.form
              key="form"
              onSubmit={submit}
              className="mt-10 w-full max-w-[320px]"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.7, ease: easeSmooth }}
            >
              <p className="text-center font-display text-[12px] font-bold uppercase tracking-[0.42em] text-[#f0d58a]">
                Enter password
              </p>

              <motion.div
                className={cn(
                  "relative mt-6 border-b-2 transition-colors duration-300",
                  denied
                    ? "border-[#d27a6e]"
                    : "border-[#d4af37]/55 focus-within:border-[#f0d58a]",
                )}
                animate={denied ? { x: [0, -10, 9, -6, 4, 0] } : { x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <input
                  ref={inputRef}
                  type="password"
                  value={value}
                  onChange={(e) => {
                    setValue(e.target.value.toUpperCase());
                    if (denied) setStatus("idle");
                  }}
                  autoComplete="off"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  aria-label="Enter password"
                  aria-invalid={denied}
                  className="h-14 w-full bg-transparent text-center font-display text-xl font-bold tracking-[0.5em] text-[#fff6d6] caret-[#f0d58a] outline-none"
                />
              </motion.div>

              <button
                type="submit"
                disabled={!value.trim() || status === "checking"}
                className="mt-7 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b8892c] via-[#e9cf86] to-[#b8892c] px-8 font-display text-xs font-bold uppercase tracking-[0.32em] text-[#2a1a0c] shadow-[0_14px_40px_rgba(212,175,55,0.28)] transition enabled:hover:scale-[1.02] disabled:opacity-75"
              >
                {status === "checking" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Unlock
                  </>
                ) : (
                  "Unlock"
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
