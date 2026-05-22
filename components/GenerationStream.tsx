"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINES = [
  "Парсинг идеи…",
  "Извлечение нарративного ядра…",
  "Маппинг на форматы дистрибуции…",
  "Расчёт leverage по каждому каналу…",
];

export function GenerationStream({ active, totalMs = 1800 }: { active: boolean; totalMs?: number }) {
  const [visible, setVisible] = useState<number>(0);

  useEffect(() => {
    if (!active) {
      setVisible(0);
      return;
    }
    const step = Math.floor(totalMs / LINES.length);
    const timers: ReturnType<typeof setTimeout>[] = [];
    LINES.forEach((_, i) => {
      timers.push(setTimeout(() => setVisible(i + 1), step * i + 80));
    });
    return () => timers.forEach(clearTimeout);
  }, [active, totalMs]);

  if (!active) return null;

  return (
    <div className="relative overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/70 p-5 backdrop-blur-xl">
      <div className="scanline top-1/3" />
      <div className="flex items-center gap-2 pb-3">
        <span className="size-1.5 rounded-full bg-[var(--color-electric)] dot-pulse" />
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
          stream · live generation
        </span>
      </div>
      <ul className="space-y-2 font-mono text-[13px] leading-relaxed">
        <AnimatePresence>
          {LINES.slice(0, visible).map((line, i) => (
            <motion.li
              key={line}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-start gap-3"
            >
              <span className="mt-1 inline-block size-1 rounded-full bg-[var(--color-violet-soft)]" />
              <span
                className={
                  i === visible - 1
                    ? "caret text-[var(--color-text)]"
                    : "text-[var(--color-text-dim)]"
                }
              >
                {line}
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
