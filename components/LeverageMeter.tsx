"use client";

import { motion } from "framer-motion";

export function LeverageMeter({ score }: { score: number }) {
  const pct = Math.max(0, Math.min(100, score));
  const tone =
    pct >= 88
      ? "text-[var(--color-cyan)]"
      : pct >= 75
        ? "text-[var(--color-violet-soft)]"
        : "text-[var(--color-text-dim)]";

  return (
    <div className="flex flex-col items-end gap-1.5">
      <div className="flex items-baseline gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-mute)]">
          leverage
        </span>
        <span className={`font-mono text-base font-semibold ${tone}`}>
          {pct}
          <span className="text-[var(--color-text-mute)] text-xs">/100</span>
        </span>
      </div>
      <div className="relative h-1 w-28 overflow-hidden rounded-full bg-[var(--color-surface-elev)]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="shimmer-fill h-full rounded-full"
        />
      </div>
    </div>
  );
}
