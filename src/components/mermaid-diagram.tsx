"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";

interface MermaidDiagramProps {
  chart: string;
}

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<boolean>(false);
  const [expanded, setExpanded] = useState<boolean>(false);

  useEffect(() => {
    let active = true;

    async function renderChart() {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "loose",
          theme: "base",
          fontFamily: "Plus Jakarta Sans, system-ui, sans-serif",
          fontSize: 15,
          themeVariables: {
            darkMode: true,
            background: "#0e1613",
            primaryColor: "#142720",
            primaryTextColor: "#e8f1ec",
            primaryBorderColor: "#10b981",
            secondaryColor: "#12201b",
            secondaryTextColor: "#d3e5dc",
            secondaryBorderColor: "#2b453a",
            tertiaryColor: "#0e1613",
            tertiaryTextColor: "#a1b8ad",
            tertiaryBorderColor: "#243b31",
            lineColor: "#34d399",
            textColor: "#e8f1ec",
            nodeTextColor: "#e8f1ec",
            edgeLabelBackground: "#0e1613",
            actorBkg: "#142720",
            actorBorder: "#10b981",
            actorTextColor: "#e8f1ec",
            actorLineColor: "#2b453a",
            signalColor: "#34d399",
            signalTextColor: "#e8f1ec",
            noteBkgColor: "#13221c",
            noteTextColor: "#d3e5dc",
            noteBorderColor: "#2b453a",
          },
          flowchart: {
            curve: "basis",
            padding: 24,
            nodeSpacing: 52,
            rankSpacing: 60,
          },
        });

        const uniqueId = `idp-diagram-${reactId}-${Math.random().toString(36).slice(2, 7)}`;
        const { svg: rendered } = await mermaid.render(uniqueId, chart.trim());
        if (active) {
          setSvg(rendered);
          setError(false);
        }
      } catch {
        if (active) setError(true);
      }
    }

    renderChart();
    return () => {
      active = false;
    };
  }, [chart, reactId]);

  function openFullscreen() {
    const dialog = dialogRef.current;
    if (!dialog || !svg) return;
    if (!dialog.open) {
      dialog.showModal();
      setExpanded(true);
    }
  }

  function closeFullscreen() {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setExpanded(false);
  }

  if (error) {
    return (
      <div className="my-6 rounded-lg border border-[var(--color-status-partial-border)] bg-[var(--color-bg-surface)] p-4 text-sm text-[var(--color-status-partial-text)]">
        This visual flow could not be displayed right now.
      </div>
    );
  }

  return (
    <>
      <figure className="group my-7 overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)]">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] px-4 py-2 text-xs text-[var(--color-text-tertiary)]">
          <span className="font-medium text-[var(--color-text-secondary)]">
            Interactive flow diagram
          </span>
          {svg && (
            <button
              type="button"
              onClick={openFullscreen}
              aria-label="Expand flow diagram full screen"
              className="inline-flex items-center gap-1.5 rounded border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-2 py-1 text-[11px] font-medium text-[var(--color-accent-text)] hover:border-[var(--color-accent-border)] hover:bg-[var(--color-accent-subtle)]"
            >
              <Maximize2 className="h-3 w-3 shrink-0" strokeWidth={1.85} aria-hidden="true" />
              Expand
            </button>
          )}
        </div>

        <div className="overflow-x-auto p-6 sm:p-8">
          {svg ? (
            <div
              className="mermaid-frame w-full min-w-[560px]"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          ) : (
            <div className="flex h-40 items-center justify-center text-sm text-[var(--color-text-tertiary)]">
              Rendering visual flow…
            </div>
          )}
        </div>
      </figure>

      <dialog
        ref={dialogRef}
        onClose={() => setExpanded(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeFullscreen();
        }}
        aria-label="Expanded flow diagram"
        className="m-auto max-h-[92dvh] w-[min(96vw,90rem)] overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] p-0 text-[var(--color-text-primary)] shadow-[var(--shadow-overlay)] backdrop:bg-black/80 backdrop:backdrop-blur-xs"
      >
        {expanded && (
          <div className="flex max-h-[92dvh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-4 py-3">
              <p className="text-sm font-medium text-[var(--color-text-primary)]">
                Flow diagram (full view)
              </p>
              <button
                type="button"
                onClick={closeFullscreen}
                aria-label="Close expanded diagram"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent-border)] hover:text-[var(--color-text-primary)]"
              >
                <X className="h-4 w-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-auto overscroll-contain bg-[var(--color-bg-canvas)] p-6 sm:p-10">
              <div
                className="mermaid-frame mx-auto w-full min-w-[680px] max-w-[1280px]"
                dangerouslySetInnerHTML={{ __html: svg }}
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
