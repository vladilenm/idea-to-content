"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, Cpu, Sparkles } from "lucide-react";

import { AuthBadge } from "@/components/AuthBadge";
import { GenerationStream } from "@/components/GenerationStream";
import { IdeaForm } from "@/components/IdeaForm";
import { Pipeline, PipelineStage } from "@/components/Pipeline";
import { ResultGrid } from "@/components/ResultGrid";
import { SaveIdeaButton } from "@/components/SaveIdeaButton";
import { ContentSystem, generateContentSystem } from "@/lib/generate";

type Phase = "idle" | "generating" | "done";

const GEN_TOTAL_MS = 1800;
const STAGE_STEP_MS = GEN_TOTAL_MS / 4;

export default function Page() {
  const [idea, setIdea] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [stage, setStage] = useState<PipelineStage>(0);
  const [result, setResult] = useState<ContentSystem | null>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => timersRef.current.forEach(clearTimeout);
  }, []);

  function clearTimers() {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }

  function runGeneration() {
    if (idea.trim().length < 8 || phase === "generating") return;
    clearTimers();
    setResult(null);
    setStage(0);
    setPhase("generating");

    [1, 2, 3, 4].forEach((s) => {
      timersRef.current.push(
        setTimeout(() => setStage(s as PipelineStage), STAGE_STEP_MS * s - 200),
      );
    });

    timersRef.current.push(
      setTimeout(() => {
        const generated = generateContentSystem(idea);
        setResult(generated);
        setPhase("done");
      }, GEN_TOTAL_MS + 120),
    );
  }

  const hasResult = phase === "done" && !!result;
  const meta = result?.meta;

  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      {/* background layers */}
      <div className="pointer-events-none fixed inset-0 bg-aurora" />
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div
        className="aurora-blob"
        style={{
          top: "-10%",
          left: "-8%",
          width: 480,
          height: 480,
          background: "rgba(139, 92, 246, 0.35)",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          top: "20%",
          right: "-10%",
          width: 520,
          height: 520,
          background: "rgba(59, 130, 246, 0.28)",
          animationDelay: "-6s",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 pb-24 pt-10 sm:px-8 sm:pt-16">
        {/* Top bar */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative flex size-8 items-center justify-center rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)]">
              <Cpu className="size-4 text-[var(--color-violet-soft)]" strokeWidth={2} />
              <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-[var(--color-cyan)] dot-pulse" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[13px] font-semibold tracking-tight">
                Content Leverage
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
                ai operator console
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 sm:flex">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
                {phase === "idle"
                  ? "standby"
                  : phase === "generating"
                    ? "running"
                    : "ready"}
              </span>
              <span
                className={`size-2 rounded-full ${
                  phase === "idle"
                    ? "bg-[var(--color-text-mute)]"
                    : phase === "generating"
                      ? "bg-[var(--color-electric)] dot-pulse"
                      : "bg-emerald-400"
                }`}
              />
            </div>
            <AuthBadge />
          </div>
        </header>

        {/* Hero */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]/60 px-3 py-1 backdrop-blur">
              <Sparkles className="size-3 text-[var(--color-violet-soft)]" strokeWidth={2.5} />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-dim)]">
                one thought → full media system
              </span>
            </div>
            <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-[56px]">
              <span className="text-grad">Идея</span>
              <span className="text-[var(--color-text-mute)]"> → </span>
              <span className="text-grad-accent">Контент-система</span>
            </h1>
            <p className="max-w-xl text-[15px] leading-relaxed text-[var(--color-text-dim)]">
              Одна сильная мысль разворачивается в YouTube-структуру, Telegram-пост и
              пять хуков для Reels/Shorts. Без бэкенда — клиентский AI-демо-пайплайн.
            </p>
          </div>

          <IdeaForm
            value={idea}
            onChange={setIdea}
            onSubmit={runGeneration}
            isGenerating={phase === "generating"}
            hasResult={hasResult}
          />
        </section>

        {/* Pipeline */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
              pipeline · идея → нарратив → форматы → дистрибуция
            </span>
            {meta && (
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-mute)] sm:inline">
                core: <span className="text-[var(--color-text-dim)]">{meta.core}</span> · angle:{" "}
                <span className="text-[var(--color-text-dim)]">{meta.angle}</span>
              </span>
            )}
          </div>
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/40 px-4 py-6 backdrop-blur-xl sm:px-8 sm:py-7">
            <Pipeline stage={stage} />
          </div>
        </section>

        {/* Generation stream */}
        <AnimatePresence>
          {phase === "generating" && (
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              <GenerationStream active totalMs={GEN_TOTAL_MS} />
            </motion.section>
          )}
        </AnimatePresence>

        {/* Empty / Cards */}
        <AnimatePresence mode="popLayout">
          {hasResult && result ? (
            <motion.section
              key="cards"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
                  output · ready to ship
                </span>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-mute)]">
                    3 формата · 7 артефактов
                  </span>
                  <SaveIdeaButton input={idea} result={result} />
                </div>
              </div>

              <ResultGrid result={result} />
            </motion.section>
          ) : phase === "idle" ? (
            <EmptyState />
          ) : null}
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-[var(--color-border)] pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
            <Activity className="size-3 text-[var(--color-violet-soft)]" strokeWidth={2.5} />
            <span>ai-era leverage · one thought → distribution machine</span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
            mock generation · client-only · v0.1
          </span>
        </footer>
      </div>
    </main>
  );
}

function EmptyState() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="grid grid-cols-1 gap-5 md:grid-cols-3"
    >
      {[
        {
          label: "YouTube · структура",
          chip: "long-form video",
        },
        {
          label: "Telegram · пост",
          chip: "distribution channel",
        },
        {
          label: "Reels / Shorts · 5 хуков",
          chip: "short-form ignition",
        },
      ].map((s) => (
        <div
          key={s.label}
          className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-[var(--color-border-strong)]/70 bg-[var(--color-surface)]/30 p-5 backdrop-blur"
        >
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
              {s.chip}
            </span>
            <span className="text-[15px] font-semibold tracking-tight text-[var(--color-text-dim)]">
              {s.label}
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
            ожидает идею
          </span>
        </div>
      ))}
    </motion.section>
  );
}
