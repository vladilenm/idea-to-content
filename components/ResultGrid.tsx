"use client";

import { useMemo } from "react";
import { Film, PlayCircle, Send } from "lucide-react";

import { ContentCard } from "@/components/ContentCard";
import { YoutubeThumbnail } from "@/components/YoutubeThumbnail";
import {
  ContentSystem,
  hooksAsText,
  telegramAsText,
  youtubeAsText,
} from "@/lib/generate";

type Props = {
  result: ContentSystem;
};

export function ResultGrid({ result }: Props) {
  const youtubeCopy = useMemo(() => youtubeAsText(result.youtube), [result]);
  const telegramCopy = useMemo(() => telegramAsText(result.telegram), [result]);
  const hooksCopy = useMemo(() => hooksAsText(result.hooksDeck), [result]);

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      <ContentCard
        index={0}
        format="YouTube · структура"
        chipLabel="long-form video"
        Icon={PlayCircle}
        accent="violet"
        meta={result.youtube.meta}
        leverage={result.youtube.leverage}
        copyText={youtubeCopy}
      >
        <div className="flex flex-col gap-3">
          <YoutubeThumbnail
            title={result.youtube.title}
            core={result.meta.core}
            angle={result.meta.angle}
            seed={result.meta.seed}
          />
          <h4 className="text-[15px] font-semibold leading-snug tracking-tight text-[var(--color-text)]">
            {result.youtube.title}
          </h4>
          <ol className="flex flex-col gap-2.5">
            {result.youtube.segments.map((s) => (
              <li
                key={s.range}
                className="grid grid-cols-[88px_1fr] gap-3 rounded-md border border-[var(--color-border)]/70 bg-[var(--color-surface-elev)]/40 px-3 py-2"
              >
                <span className="font-mono text-[11px] tabular-nums leading-snug text-[var(--color-violet-soft)]">
                  {s.range}
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[12px] font-semibold tracking-tight text-[var(--color-text)]">
                    {s.label}
                  </span>
                  <span className="text-[12px] leading-relaxed text-[var(--color-text-dim)]">
                    {s.body}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </ContentCard>

      <ContentCard
        index={1}
        format="Telegram · пост"
        chipLabel="distribution channel"
        Icon={Send}
        accent="electric"
        meta={result.telegram.meta}
        leverage={result.telegram.leverage}
        copyText={telegramCopy}
      >
        <div className="flex flex-col gap-3">
          <h4 className="text-[15px] font-semibold leading-snug tracking-tight text-[var(--color-text)]">
            {result.telegram.headline}
          </h4>
          <div className="flex flex-col gap-3">
            {result.telegram.body.map((p, i) => (
              <p
                key={i}
                className="text-[13px] leading-relaxed text-[var(--color-text-dim)]"
              >
                {p}
              </p>
            ))}
          </div>
          <div className="mt-1 rounded-md border border-[var(--color-electric)]/30 bg-[var(--color-electric)]/5 px-3 py-2 text-[13px] font-medium text-[var(--color-text)]">
            {result.telegram.cta}
          </div>
        </div>
      </ContentCard>

      <ContentCard
        index={2}
        format="Reels / Shorts · 5 хуков"
        chipLabel="short-form ignition"
        Icon={Film}
        accent="cyan"
        meta={result.hooksDeck.meta}
        leverage={result.hooksDeck.leverage}
        copyText={hooksCopy}
      >
        <ul className="flex flex-col gap-2.5">
          {result.hooksDeck.hooks.map((h) => (
            <li
              key={h.index}
              className="group flex items-start gap-3 rounded-md border border-[var(--color-border)]/70 bg-[var(--color-surface-elev)]/40 px-3 py-2.5 transition hover:border-[var(--color-cyan)]/40"
            >
              <span className="mt-0.5 font-mono text-[11px] font-semibold tabular-nums text-[var(--color-cyan)]">
                0{h.index}
              </span>
              <span className="text-[13px] leading-relaxed text-[var(--color-text)]">
                {h.text}
              </span>
            </li>
          ))}
        </ul>
      </ContentCard>
    </div>
  );
}
