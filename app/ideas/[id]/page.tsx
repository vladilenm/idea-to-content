import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Bookmark } from "lucide-react";

import { AuthBadge } from "@/components/AuthBadge";
import { ResultGrid } from "@/components/ResultGrid";
import type { ContentSystem } from "@/lib/generate";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

type IdeaRow = {
  id: string;
  input: string;
  result: ContentSystem;
  created_at: string;
};

type Props = {
  params: Promise<{ id: string }>;
};

export default async function IdeaViewPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?next=/ideas/${id}`);
  }

  const { data: idea, error } = await supabase
    .from("ideas")
    .select("id, input, result, created_at")
    .eq("id", id)
    .maybeSingle<IdeaRow>();

  if (error || !idea) {
    notFound();
  }

  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <div className="pointer-events-none fixed inset-0 bg-aurora" />
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div
        className="aurora-blob"
        style={{
          top: "-10%",
          left: "-8%",
          width: 480,
          height: 480,
          background: "rgba(139, 92, 246, 0.3)",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          top: "20%",
          right: "-10%",
          width: 520,
          height: 520,
          background: "rgba(59, 130, 246, 0.24)",
          animationDelay: "-6s",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 pb-24 pt-10 sm:px-8 sm:pt-16">
        <header className="flex items-center justify-between">
          <Link
            href="/ideas"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)] transition hover:text-[var(--color-text-dim)]"
          >
            <ArrowLeft className="size-3" strokeWidth={2.5} />
            к списку
          </Link>
          <AuthBadge />
        </header>

        <section className="flex flex-col gap-4">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]/60 px-3 py-1 backdrop-blur">
            <Bookmark className="size-3 text-[var(--color-violet-soft)]" strokeWidth={2.5} />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-dim)]">
              сохранено · {formatDate(idea.created_at)}
            </span>
          </div>
          <h1 className="max-w-3xl text-balance text-2xl font-semibold leading-snug tracking-tight sm:text-3xl md:text-[34px]">
            <span className="text-grad">{idea.input}</span>
          </h1>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
            core: <span className="text-[var(--color-text-dim)]">{idea.result.meta.core}</span> ·
            angle:{" "}
            <span className="text-[var(--color-text-dim)]">{idea.result.meta.angle}</span>
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
              output · cached snapshot
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-mute)]">
              без перегенерации
            </span>
          </div>
          <ResultGrid result={idea.result} />
        </section>
      </div>
    </main>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("ru-RU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
