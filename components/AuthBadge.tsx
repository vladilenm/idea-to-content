"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, LogIn, LogOut, User } from "lucide-react";

import { createClient } from "@/lib/supabase/client";

type Status = "loading" | "anon" | "signed-in";

export function AuthBadge() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("loading");
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        setEmail(data.user.email ?? null);
        setStatus("signed-in");
      } else {
        setStatus("anon");
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setEmail(session.user.email ?? null);
        setStatus("signed-in");
      } else {
        setEmail(null);
        setStatus("anon");
      }
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  async function onSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.refresh();
  }

  if (status === "loading") {
    return (
      <span className="inline-flex h-7 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/40 px-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-mute)]">
        …
      </span>
    );
  }

  if (status === "anon") {
    return (
      <Link
        href="/login"
        className="inline-flex h-7 items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]/60 px-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-dim)] transition hover:border-[var(--color-violet-soft)]/50 hover:text-[var(--color-text)]"
      >
        <LogIn className="size-3" strokeWidth={2.5} />
        войти
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/ideas"
        title="Мои идеи"
        className="inline-flex h-7 items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]/60 px-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-dim)] transition hover:border-[var(--color-violet-soft)]/50 hover:text-[var(--color-text)]"
      >
        <Bookmark className="size-3" strokeWidth={2.5} />
        <span className="hidden sm:inline">мои идеи</span>
      </Link>
      <div className="inline-flex h-7 items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]/60 pl-2.5 pr-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-dim)]">
        <User className="size-3 text-[var(--color-violet-soft)]" strokeWidth={2.5} />
        <span className="hidden max-w-[160px] truncate normal-case tracking-normal text-[11px] text-[var(--color-text)] sm:inline">
          {email}
        </span>
        <button
          type="button"
          onClick={onSignOut}
          title="Выйти"
          className="inline-flex size-5 items-center justify-center rounded-full text-[var(--color-text-mute)] transition hover:bg-[var(--color-surface-elev)] hover:text-[var(--color-text)]"
        >
          <LogOut className="size-3" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}
