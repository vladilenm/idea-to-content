import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Bookmark, Inbox } from "lucide-react";

import { AuthBadge } from "@/components/AuthBadge";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

type IdeaRow = {
  id: string;
  input: string;
  created_at: string;
};

export default async function IdeasListPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/ideas");
  }

  const { data: ideas, error } = await supabase
    .from("ideas")
    .select("id, input, created_at")
    .order("created_at", { ascending: false })
    .returns<IdeaRow[]>();

  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <div className="pointer-events-none fixed inset-0 bg-aurora" />
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div
        className="aurora-blob"
        style={{
          top: "-10%",
          left: "-8%",
          width: 420,
          height: 420,
          background: "rgba(139, 92, 246, 0.28)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col gap-10 px-5 pb-24 pt-10 sm:px-8 sm:pt-16">
        <header className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)] transition hover:text-[var(--color-text-dim)]"
          >
            <ArrowLeft className="size-3" strokeWidth={2.5} />
            на главную
          </Link>
          <AuthBadge />
        </header>

        <section className="flex flex-col gap-3">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]/60 px-3 py-1 backdrop-blur">
            <Bookmark className="size-3 text-[var(--color-violet-soft)]" strokeWidth={2.5} />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-dim)]">
              мои идеи · {ideas?.length ?? 0}
            </span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            <span className="text-grad">Сохранённые</span>{" "}
            <span className="text-[var(--color-text-mute)]">·</span>{" "}
            <span className="text-grad-accent">контент-системы</span>
          </h1>
        </section>

        {error ? (
          <div className="rounded-xl border border-amber-400/30 bg-amber-400/5 px-4 py-3 text-[13px] text-amber-300/90">
            Не удалось загрузить идеи: {error.message}
          </div>
        ) : !ideas || ideas.length === 0 ? (
          <EmptyList />
        ) : (
          <ul className="flex flex-col gap-3">
            {ideas.map((idea) => (
              <li key={idea.id}>
                <Link
                  href={`/ideas/${idea.id}`}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/40 px-4 py-3.5 backdrop-blur-xl transition hover:border-[var(--color-violet-soft)]/40 hover:bg-[var(--color-surface)]/60"
                >
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="truncate text-[14px] font-medium text-[var(--color-text)]">
                      {idea.input}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
                      {formatDate(idea.created_at)}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-[var(--color-text-mute)] transition group-hover:text-[var(--color-violet-soft)]"
                    strokeWidth={2.5}
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}

function EmptyList() {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-[var(--color-border-strong)]/70 bg-[var(--color-surface)]/30 px-6 py-14 text-center backdrop-blur">
      <Inbox className="size-6 text-[var(--color-text-mute)]" strokeWidth={1.5} />
      <p className="text-[14px] text-[var(--color-text-dim)]">
        Пока пусто. Сгенерируй идею на{" "}
        <Link
          href="/"
          className="text-[var(--color-violet-soft)] underline-offset-4 hover:underline"
        >
          главной
        </Link>{" "}
        и нажми «сохранить».
      </p>
    </div>
  );
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}
