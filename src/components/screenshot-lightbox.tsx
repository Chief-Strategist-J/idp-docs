"use client";

import { useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";

interface ScreenshotLightboxProps {
  src: string;
  alt?: string;
}

export function ScreenshotLightbox({ src, alt }: ScreenshotLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function openModal() {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setOpen(true);
    }
  }

  function closeModal() {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setOpen(false);
  }

  return (
    <>
      <figure className="group my-7 overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] transition-colors hover:border-[var(--color-accent-border)]">
        <button
          type="button"
          onClick={openModal}
          aria-label={`Enlarge screenshot: ${alt || "Platform Portal screen"}`}
          className="relative block w-full cursor-zoom-in overflow-hidden bg-[var(--color-bg-canvas)] text-start focus-visible:outline-offset-[-2px]"
        >
          <img
            src={src}
            alt={alt ?? ""}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full !my-0 !rounded-none !outline-none transition-transform duration-200 ease-out motion-safe:group-hover:scale-[1.008]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-[var(--color-accent-border)] bg-[var(--color-bg-canvas)]/90 px-2.5 py-1 text-xs font-medium text-[var(--color-accent-text)] opacity-0 shadow-sm backdrop-blur transition-opacity duration-150 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <Maximize2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} />
            Click to enlarge
          </span>
        </button>

        {alt && (
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] px-4 py-2.5 text-xs text-[var(--color-text-secondary)]">
            <span className="min-w-0 flex-1">{alt}</span>
            <button
              type="button"
              onClick={openModal}
              className="shrink-0 font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
            >
              Zoom
            </button>
          </figcaption>
        )}
      </figure>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        aria-label={alt || "Full-size screenshot preview"}
        className="m-auto max-h-[94dvh] w-[min(96vw,92rem)] overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] p-0 text-[var(--color-text-primary)] shadow-[var(--shadow-overlay)] backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {open && (
          <div className="flex max-h-[94dvh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-4 py-3">
              <p className="min-w-0 truncate text-sm font-medium text-[var(--color-text-primary)]">
                {alt || "Screenshot preview"}
              </p>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close enlarged screenshot"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent-border)] hover:text-[var(--color-text-primary)]"
              >
                <X className="h-4 w-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-auto overscroll-contain bg-[var(--color-bg-canvas)] p-3 sm:p-4">
              <img
                src={src}
                alt={alt ?? ""}
                className="mx-auto block h-auto w-full max-w-[1440px] rounded-md border border-[var(--color-border-subtle)]"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
