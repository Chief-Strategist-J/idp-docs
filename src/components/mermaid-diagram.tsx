"use client";

import { useEffect, useId, useState } from "react";

interface MermaidDiagramProps {
  chart: string;
}

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    let active = true;

    async function renderChart() {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "loose",
          theme: "base",
          fontFamily: "IBM Plex Sans, system-ui, sans-serif",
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

  if (error) {
    return (
      <div className="my-6 rounded-lg border border-[var(--color-status-partial-border)] bg-[var(--color-bg-surface)] p-4 text-sm text-[var(--color-status-partial-text)]">
        This visual flow could not be displayed right now.
      </div>
    );
  }

  return (
    <figure className="my-7 overflow-x-auto rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] p-6 sm:p-8">
      {svg ? (
        <div
          className="mermaid-frame w-full min-w-[560px]"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <div className="flex h-36 items-center justify-center text-sm text-[var(--color-text-tertiary)]">
          Rendering visual flow…
        </div>
      )}
    </figure>
  );
}
