"use client";

import { Loader2, Zap } from "lucide-react";
import { motion } from "framer-motion";

type Props = {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  isGenerating: boolean;
  hasResult: boolean;
};

export function IdeaForm({ value, onChange, onSubmit, isGenerating, hasResult }: Props) {
  const tooShort = value.trim().length < 8;
  const disabled = isGenerating || tooShort;
  const charCount = value.length;

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && !disabled) {
      e.preventDefault();
      onSubmit();
    }
  }

  return (
    <div className="relative">
      <div className="border-grad relative rounded-2xl">
        <div className="relative z-10 rounded-2xl bg-[var(--color-surface)]/80 p-1.5 backdrop-blur-xl">
          <div className="relative overflow-hidden rounded-xl bg-[var(--color-bg)]/60">
            <div className="flex items-center justify-between border-b border-[var(--color-border)]/80 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-[var(--color-violet-soft)] dot-pulse" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
                  input · raw idea
                </span>
              </div>
              <span className="font-mono text-[10px] tabular-nums text-[var(--color-text-mute)]">
                {charCount} / 500
              </span>
            </div>
            <textarea
              value={value}
              onChange={(e) => onChange(e.target.value.slice(0, 500))}
              onKeyDown={onKeyDown}
              placeholder="Напиши сырую мысль. Одной фразы достаточно. Например: AI-операторы заменят SaaS-интерфейсы."
              rows={4}
              spellCheck={false}
              className="block w-full resize-none bg-transparent px-4 py-4 font-sans text-[15px] leading-relaxed text-[var(--color-text)] placeholder:text-[var(--color-text-mute)] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between gap-3 px-3 py-3">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-mute)]">
              {tooShort && !isGenerating ? (
                <span className="text-amber-400/70">Нужно минимум 8 символов</span>
              ) : (
                <>
                  <kbd className="rounded border border-[var(--color-border)] bg-[var(--color-surface-elev)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-text-dim)]">
                    ⌘
                  </kbd>
                  <span>+</span>
                  <kbd className="rounded border border-[var(--color-border)] bg-[var(--color-surface-elev)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-text-dim)]">
                    Enter
                  </kbd>
                  <span className="ml-1">для запуска</span>
                </>
              )}
            </div>

            <motion.button
              whileHover={disabled ? undefined : { scale: 1.02 }}
              whileTap={disabled ? undefined : { scale: 0.98 }}
              type="button"
              onClick={onSubmit}
              disabled={disabled}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl px-5 py-2.5 text-sm font-semibold tracking-tight text-white shadow-[0_8px_32px_-8px_rgba(139,92,246,0.55)] transition disabled:opacity-40 disabled:shadow-none"
              style={{
                background:
                  "linear-gradient(135deg, #8b5cf6 0%, #6366f1 45%, #3b82f6 100%)",
              }}
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              {isGenerating ? (
                <>
                  <Loader2 className="size-4 animate-spin" strokeWidth={2.5} />
                  <span className="relative">Генерация…</span>
                </>
              ) : (
                <>
                  <Zap className="size-4" strokeWidth={2.5} />
                  <span className="relative">
                    {hasResult ? "Сгенерировать заново" : "Развернуть в контент-систему"}
                  </span>
                </>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
