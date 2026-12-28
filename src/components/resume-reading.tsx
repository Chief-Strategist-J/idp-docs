"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, History } from "lucide-react";

const LAST_READ_KEY = "idp-docs-last-read";

export function ResumeReading() {
  const [last, setLast] = useState<{ slug: string; title: string } | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LAST_READ_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { slug?: string; title?: string };
      if (parsed?.slug && parsed?.title) {
        setLast({ slug: parsed.slug, title: parsed.title });
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  if (!last) return null;

  return (
    <Link
      href={`/docs/${last.slug}`}
      className="inline-flex h-10 items-center gap-2 rounded-md border border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] px-3.5 text-xs font-medium text-[var(--color-accent-text)] motion-stage hover:border-[var(--color-accent-solid)]"
    >
      <History className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} aria-hidden="true" />
      <span className="max-w-[16rem] truncate">Continue: {last.title}</span>
      <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
    </Link>
  );
}
