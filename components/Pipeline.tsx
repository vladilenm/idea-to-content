"use client";

import { motion } from "framer-motion";
import { Lightbulb, Network, LayoutGrid, Radio } from "lucide-react";

export type PipelineStage = 0 | 1 | 2 | 3 | 4;

const STAGES = [
  { label: "Идея", desc: "raw signal", Icon: Lightbulb },
  { label: "Нарратив", desc: "core angle", Icon: Network },
  { label: "Форматы", desc: "format mapping", Icon: LayoutGrid },
  { label: "Дистрибуция", desc: "channel mix", Icon: Radio },
];

export function Pipeline({ stage }: { stage: PipelineStage }) {
  return (
    <div className="relative w-full">
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {STAGES.map((s, i) => {
          const active = stage > i;
          const current = stage === i + 1;
          return (
            <div key={s.label} className="relative flex flex-col items-center">
              {/* connector */}
              {i < STAGES.length - 1 && (
                <div className="pointer-events-none absolute left-1/2 top-5 z-0 h-px w-full">
                  <div className="relative h-px w-full overflow-hidden bg-[var(--color-border)]">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: active ? 1 : 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      style={{ transformOrigin: "0% 50%" }}
                      className="absolute inset-0 bg-gradient-to-r from-[var(--color-violet)] via-[var(--color-electric)] to-[var(--color-cyan)]"
                    />
                  </div>
                </div>
              )}

              <motion.div
                initial={false}
                animate={{
                  borderColor: active
                    ? "rgba(167, 139, 250, 0.65)"
                    : current
                      ? "rgba(96, 165, 250, 0.55)"
                      : "rgba(31, 31, 46, 1)",
                  background: active
                    ? "linear-gradient(135deg, rgba(139,92,246,0.18), rgba(59,130,246,0.12))"
                    : "var(--color-surface)",
                  boxShadow: active
                    ? "0 0 28px -8px rgba(139,92,246,0.65), inset 0 1px 0 0 rgba(255,255,255,0.06)"
                    : current
                      ? "0 0 24px -10px rgba(96,165,250,0.7)"
                      : "0 0 0 0 transparent",
                }}
                transition={{ duration: 0.35 }}
                className="relative z-10 flex size-10 items-center justify-center rounded-full border bg-[var(--color-surface)]"
              >
                <s.Icon
                  className={`size-4 transition-colors ${
                    active
                      ? "text-[var(--color-violet-soft)]"
                      : current
                        ? "text-[var(--color-electric)]"
                        : "text-[var(--color-text-mute)]"
                  }`}
                  strokeWidth={2}
                />
                {current && (
                  <motion.span
                    initial={{ scale: 1, opacity: 0.6 }}
                    animate={{ scale: 1.7, opacity: 0 }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full border border-[var(--color-electric)]"
                  />
                )}
              </motion.div>

              <div className="mt-3 flex flex-col items-center text-center">
                <span
                  className={`text-xs font-semibold tracking-tight transition-colors ${
                    active || current ? "text-[var(--color-text)]" : "text-[var(--color-text-dim)]"
                  }`}
                >
                  {s.label}
                </span>
                <span className="mt-0.5 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-mute)] sm:block">
                  {s.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
