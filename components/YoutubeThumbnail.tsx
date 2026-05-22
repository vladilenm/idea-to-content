"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ImageIcon, RefreshCw } from "lucide-react";

type Props = {
  title: string;
  core: string;
  angle: string;
  seed: number;
};

function buildPrompt(core: string, angle: string): string {
  return [
    `Editorial cinematic photograph illustrating the concept of "${core}"`,
    `${angle} perspective`,
    "high-contrast moody lighting",
    "deep violet to electric blue gradient",
    "premium magazine cover aesthetic",
    "sharp focus, shallow depth of field",
    "no text, no logos, no watermarks",
    "16:9 widescreen composition",
  ].join(", ");
}

function buildUrl(prompt: string, seed: number): string {
  const params = new URLSearchParams({
    width: "1280",
    height: "720",
    seed: String(seed),
    model: "flux",
    nologo: "true",
  });
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?${params.toString()}`;
}

const MAX_RETRIES = 4;

export function YoutubeThumbnail({ title, core, angle, seed }: Props) {
  const [variant, setVariant] = useState(0);
  const [retry, setRetry] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const prompt = useMemo(() => buildPrompt(core, angle), [core, angle]);
  const url = useMemo(
    () => buildUrl(prompt, seed + variant * 9973 + retry * 31337),
    [prompt, seed, variant, retry],
  );

  function refresh() {
    setLoaded(false);
    setErrored(false);
    setRetry(0);
    setVariant((v) => v + 1);
  }

  function handleLoad(e: React.SyntheticEvent<HTMLImageElement>) {
    if (e.currentTarget.naturalWidth === 0) {
      if (retry < MAX_RETRIES) setRetry((r) => r + 1);
      else setErrored(true);
      return;
    }
    setLoaded(true);
  }

  function handleError() {
    if (retry < MAX_RETRIES) setRetry((r) => r + 1);
    else setErrored(true);
  }

  return (
    <div className="relative overflow-hidden rounded-lg border border-[var(--color-border)]/70 bg-[var(--color-surface-elev)]/40">
      <div className="relative aspect-video w-full">
        {!loaded && !errored && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[var(--color-violet-soft)]/10 via-[var(--color-electric)]/10 to-[var(--color-cyan)]/10" />
        )}
        {errored ? (
          <div className="absolute inset-0 flex items-center justify-center gap-2 text-[12px] text-[var(--color-text-mute)]">
            <ImageIcon className="size-4" strokeWidth={2} />
            обложка недоступна
          </div>
        ) : (
          <motion.img
            key={url}
            src={url}
            alt={title}
            loading="eager"
            decoding="async"
            onLoad={handleLoad}
            onError={handleError}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: loaded ? 1 : 0, scale: loaded ? 1 : 1.02 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 size-full object-cover"
          />
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--color-bg)]/80 to-transparent" />

        <div className="absolute left-2 top-2 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-2 py-0.5 backdrop-blur">
          <span className="size-1.5 rounded-full bg-[var(--color-cyan)] dot-pulse" />
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/80">
            ai · pollinations · flux
          </span>
        </div>

        <button
          type="button"
          onClick={refresh}
          disabled={!loaded && !errored}
          className="absolute right-2 top-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.18em] text-white/85 backdrop-blur transition hover:border-[var(--color-violet-soft)]/60 hover:text-white disabled:opacity-40"
          aria-label="Перегенерировать обложку"
        >
          <RefreshCw className={`size-3 ${!loaded && !errored ? "animate-spin" : ""}`} strokeWidth={2.4} />
          new
        </button>
      </div>
    </div>
  );
}
