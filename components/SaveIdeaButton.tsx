"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Bookmark, Check, Loader2, LogIn } from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import type { ContentSystem } from "@/lib/generate";

type Props = {
  input: string;
  result: ContentSystem;
};

type AuthStatus = "loading" | "anon" | "signed-in";
type SaveStatus = "idle" | "saving" | "saved" | "error";

export function SaveIdeaButton({ input, result }: Props) {
  const [authStatus, setAuthStatus] = useState<AuthStatus>("loading");
  const [userId, setUserId] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [savedId, setSavedId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        setUserId(data.user.id);
        setAuthStatus("signed-in");
      } else {
        setAuthStatus("anon");
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUserId(session.user.id);
        setAuthStatus("signed-in");
      } else {
        setUserId(null);
        setAuthStatus("anon");
      }
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  // Reset save state if the result changes (new generation).
  useEffect(() => {
    setSaveStatus("idle");
    setSavedId(null);
    setErrorMessage("");
  }, [result]);

  async function onSave() {
    if (!userId || saveStatus === "saving" || saveStatus === "saved") return;

    setSaveStatus("saving");
    setErrorMessage("");

    const supabase = createClient();
    const { data, error } = await supabase
      .from("ideas")
      .insert({
        user_id: userId,
        input,
        result,
      })
      .select("id")
      .single();

    if (error || !data) {
      setErrorMessage(error?.message ?? "Не удалось сохранить");
      setSaveStatus("error");
      return;
    }

    setSavedId(data.id);
    setSaveStatus("saved");
  }

  if (authStatus === "loading") {
    return (
      <span className="inline-flex h-7 items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/40 px-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
        …
      </span>
    );
  }

  if (authStatus === "anon") {
    return (
      <Link
        href="/login"
        className="inline-flex h-7 items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]/60 px-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-dim)] transition hover:border-[var(--color-violet-soft)]/50 hover:text-[var(--color-text)]"
      >
        <LogIn className="size-3" strokeWidth={2.5} />
        войди, чтобы сохранить
      </Link>
    );
  }

  if (saveStatus === "saved" && savedId) {
    return (
      <div className="inline-flex h-7 items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/5 pl-3 pr-1 font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-300/90">
        <Check className="size-3" strokeWidth={2.5} />
        сохранено
        <Link
          href={`/ideas/${savedId}`}
          className="inline-flex h-5 items-center gap-1 rounded-full bg-emerald-400/15 px-2 normal-case tracking-normal text-[11px] text-emerald-200 transition hover:bg-emerald-400/25"
        >
          открыть
          <ArrowUpRight className="size-3" strokeWidth={2.5} />
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {saveStatus === "error" && (
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-300/90">
          {errorMessage || "ошибка"}
        </span>
      )}
      <button
        type="button"
        onClick={onSave}
        disabled={saveStatus === "saving"}
        className="inline-flex h-7 items-center gap-1.5 rounded-full border border-[var(--color-violet-soft)]/50 bg-[var(--color-violet-soft)]/10 px-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text)] transition hover:border-[var(--color-violet-soft)]/80 hover:bg-[var(--color-violet-soft)]/15 disabled:opacity-50"
      >
        {saveStatus === "saving" ? (
          <>
            <Loader2 className="size-3 animate-spin" strokeWidth={2.5} />
            сохраняем…
          </>
        ) : (
          <>
            <Bookmark className="size-3" strokeWidth={2.5} />
            сохранить
          </>
        )}
      </button>
    </div>
  );
}
