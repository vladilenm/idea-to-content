"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({ text, label = "Копировать" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function handle() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handle}
      className="group inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elev)]/60 px-3 py-1.5 text-xs font-medium text-[var(--color-text-dim)] transition hover:border-[var(--color-violet-soft)]/50 hover:text-[var(--color-text)] hover:shadow-[0_0_24px_-12px_rgba(139,92,246,0.8)] active:scale-[0.98]"
    >
      {copied ? (
        <>
          <Check className="size-3.5 text-emerald-400" strokeWidth={2.5} />
          <span className="text-emerald-300">Скопировано</span>
        </>
      ) : (
        <>
          <Copy className="size-3.5 transition group-hover:text-[var(--color-violet-soft)]" strokeWidth={2} />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
