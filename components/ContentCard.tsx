"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";
import { CopyButton } from "./CopyButton";
import { LeverageMeter } from "./LeverageMeter";

type Props = {
  index: number;
  format: string;
  chipLabel: string;
  Icon: LucideIcon;
  accent: "violet" | "electric" | "cyan";
  meta: string;
  leverage: number;
  copyText: string;
  children: ReactNode;
};

const ACCENT_MAP = {
  violet: {
    chipBg: "rgba(139, 92, 246, 0.12)",
    chipBorder: "rgba(139, 92, 246, 0.35)",
    chipText: "text-[var(--color-violet-soft)]",
  },
  electric: {
    chipBg: "rgba(59, 130, 246, 0.12)",
    chipBorder: "rgba(59, 130, 246, 0.35)",
    chipText: "text-[var(--color-electric)]",
  },
  cyan: {
    chipBg: "rgba(34, 211, 238, 0.10)",
    chipBorder: "rgba(34, 211, 238, 0.32)",
    chipText: "text-[var(--color-cyan)]",
  },
};

export function ContentCard({
  index,
  format,
  chipLabel,
  Icon,
  accent,
  meta,
  leverage,
  copyText,
  children,
}: Props) {
  const a = ACCENT_MAP[accent];

  return (
    <motion.article
      initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.7, delay: index * 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="card-glow relative flex h-full flex-col overflow-hidden rounded-2xl bg-[var(--color-surface)]/75 backdrop-blur-xl"
    >
      <header className="relative flex items-start justify-between gap-4 p-5">
        <div className="flex items-start gap-3">
          <div
            className="flex size-9 shrink-0 items-center justify-center rounded-lg border"
            style={{ background: a.chipBg, borderColor: a.chipBorder }}
          >
            <Icon className={`size-4 ${a.chipText}`} strokeWidth={2} />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
              {chipLabel}
            </span>
            <h3 className="mt-0.5 text-base font-semibold tracking-tight text-[var(--color-text)]">
              {format}
            </h3>
          </div>
        </div>
        <LeverageMeter score={leverage} />
      </header>

      <div className="relative mx-5 h-px bg-gradient-to-r from-transparent via-[var(--color-border-strong)] to-transparent" />

      <div className="relative flex-1 p-5">{children}</div>

      <footer className="relative flex items-center justify-between gap-3 border-t border-[var(--color-border)] bg-[var(--color-bg)]/40 px-5 py-3">
        <CopyButton text={copyText} />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-mute)]">
          {meta}
        </span>
      </footer>
    </motion.article>
  );
}
