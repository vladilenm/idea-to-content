"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Mail, Send } from "lucide-react";
import { motion } from "framer-motion";

import { createClient } from "@/lib/supabase/client";

type Phase = "idle" | "sending" | "sent" | "error";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const disabled = !emailValid || phase === "sending";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (disabled) return;

    setPhase("sending");
    setErrorMessage("");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setErrorMessage(error.message);
      setPhase("error");
      return;
    }

    setPhase("sent");
  }

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-16">
      <div className="pointer-events-none fixed inset-0 bg-aurora" />
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div
        className="aurora-blob"
        style={{
          top: "-10%",
          left: "-8%",
          width: 420,
          height: 420,
          background: "rgba(139, 92, 246, 0.32)",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          bottom: "-12%",
          right: "-10%",
          width: 460,
          height: 460,
          background: "rgba(59, 130, 246, 0.26)",
          animationDelay: "-6s",
        }}
      />

      <div className="relative z-10 w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)] transition hover:text-[var(--color-text-dim)]"
        >
          <ArrowLeft className="size-3" strokeWidth={2.5} />
          назад
        </Link>

        <div className="border-grad rounded-2xl">
          <div className="rounded-2xl bg-[var(--color-surface)]/80 p-1.5 backdrop-blur-xl">
            <div className="rounded-xl bg-[var(--color-bg)]/60 p-6 sm:p-8">
              <div className="flex flex-col gap-2">
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]/60 px-3 py-1 backdrop-blur">
                  <Mail className="size-3 text-[var(--color-violet-soft)]" strokeWidth={2.5} />
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-dim)]">
                    magic link · passwordless
                  </span>
                </div>
                <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  <span className="text-grad">Вход</span>
                </h1>
                <p className="text-[14px] leading-relaxed text-[var(--color-text-dim)]">
                  Введи email — пришлём ссылку, по которой можно зайти. Без пароля.
                </p>
              </div>

              {phase === "sent" ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 rounded-xl border border-emerald-400/30 bg-emerald-400/5 px-4 py-4 text-[13px] leading-relaxed text-[var(--color-text)]"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-400/80">
                    отправлено
                  </span>
                  <p className="mt-1.5">
                    Письмо ушло на <span className="font-medium">{email}</span>. Открой его и
                    нажми на ссылку — вернёшься уже залогиненным.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
                      email
                    </span>
                    <input
                      type="email"
                      autoComplete="email"
                      autoFocus
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elev)]/40 px-4 py-3 text-[15px] text-[var(--color-text)] placeholder:text-[var(--color-text-mute)] focus:border-[var(--color-violet-soft)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--color-violet-soft)]/20"
                    />
                  </label>

                  {phase === "error" && (
                    <div className="rounded-md border border-amber-400/30 bg-amber-400/5 px-3 py-2 text-[12px] text-amber-300/90">
                      {errorMessage || "Что-то пошло не так. Попробуй ещё раз."}
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={disabled}
                    whileHover={disabled ? undefined : { scale: 1.01 }}
                    whileTap={disabled ? undefined : { scale: 0.99 }}
                    className="group relative mt-1 inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-3 text-sm font-semibold tracking-tight text-white shadow-[0_8px_32px_-8px_rgba(139,92,246,0.55)] transition disabled:opacity-40 disabled:shadow-none"
                    style={{
                      background:
                        "linear-gradient(135deg, #8b5cf6 0%, #6366f1 45%, #3b82f6 100%)",
                    }}
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    {phase === "sending" ? (
                      <>
                        <Loader2 className="size-4 animate-spin" strokeWidth={2.5} />
                        <span className="relative">Отправляем…</span>
                      </>
                    ) : (
                      <>
                        <Send className="size-4" strokeWidth={2.5} />
                        <span className="relative">Прислать ссылку</span>
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </div>

        <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
          supabase magic link · session via httpOnly cookies
        </p>
      </div>
    </main>
  );
}
