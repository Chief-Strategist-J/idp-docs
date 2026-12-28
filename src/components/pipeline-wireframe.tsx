"use client";

import { useState } from "react";
import Link from "next/link";
import { PIPELINE_LAYERS, type PipelineLayer } from "@/lib/modules";
import { cn } from "@/lib/utils";

/**
 * Interactive five-stage journey visual written in plain English.
 * Dark + emerald palette with keyboard-accessible step buttons.
 */
export function PipelineWireframe() {
  const [activeId, setActiveId] = useState<string>(PIPELINE_LAYERS[2].id);
  const activeLayer: PipelineLayer =
    PIPELINE_LAYERS.find((l) => l.id === activeId) ?? PIPELINE_LAYERS[0];

  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="flex items-center justify-between gap-4 border-b border-[var(--color-border-subtle)] pb-3 text-xs text-[var(--color-text-tertiary)]">
        <span className="font-medium text-[var(--color-text-secondary)]">
          Five-step journey to live
        </span>
        <span className="tabular-nums">Click any layer to explore</span>
      </div>

      {/* Layered dark-green SVG flow */}
      <div className="min-w-0 flex-1">
        <svg
          viewBox="0 0 520 400"
          role="img"
          aria-label="Five-step visual journey from Identity and permissions to Everyday health and cost care"
          className="mx-auto w-full max-w-[660px] overflow-visible"
        >
          <line
            x1="230"
            y1="26"
            x2="230"
            y2="376"
            stroke="var(--color-border-strong)"
            strokeWidth="1.2"
            strokeDasharray="3 4"
          />

          {PIPELINE_LAYERS.map((layer, index) => {
            const y = 40 + index * 72;
            const isActive = layer.id === activeId;
            const strokeColor = isActive
              ? "var(--color-accent-solid)"
              : layer.id === "recovery"
                ? "var(--color-status-partial-text)"
                : "var(--color-border-strong)";
            const fillColor = isActive
              ? "rgba(16, 185, 129, 0.16)"
              : "var(--color-bg-surface)";

            return (
              <g
                key={layer.id}
                className="cursor-pointer motion-stage"
                onClick={() => setActiveId(layer.id)}
              >
                <path
                  d={`M 390 ${y + 20} L 428 ${y + 20}`}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={isActive ? 1.8 : 1.1}
                  strokeDasharray={isActive ? undefined : "2 3"}
                />
                <circle
                  cx="430"
                  cy={y + 20}
                  r={isActive ? 4 : 3}
                  fill={isActive ? "var(--color-accent-solid)" : "var(--color-border-strong)"}
                />

                <polygon
                  points={`230,${y - 16} 418,${y + 20} 230,${y + 56} 42,${y + 20}`}
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth={isActive ? 2 : 1.25}
                />
                <polyline
                  points={`42,${y + 20} 42,${y + 28} 230,${y + 64} 418,${y + 28} 418,${y + 20}`}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={isActive ? 1.4 : 1}
                  opacity={isActive ? 0.9 : 0.5}
                />

                <text
                  x="230"
                  y={y + 25}
                  textAnchor="middle"
                  className="text-[12.5px] font-semibold"
                  fill={isActive ? "var(--color-accent-text)" : "var(--color-text-primary)"}
                >
                  {layer.stepLabel} · {layer.title}
                </text>

                <text
                  x="442"
                  y={y + 25}
                  className="text-[12px] font-medium"
                  fill={isActive ? "var(--color-accent-text)" : "var(--color-text-tertiary)"}
                >
                  {isActive ? "Selected" : "View"}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Keyboard-accessible stage tabs */}
      <div
        role="tablist"
        aria-label="Release journey stages"
        className="flex flex-wrap gap-1.5"
      >
        {PIPELINE_LAYERS.map((layer) => {
          const active = layer.id === activeId;
          return (
            <button
              key={layer.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(layer.id)}
              className={cn(
                "rounded-md border px-2.5 py-1 text-xs font-medium motion-stage",
                active
                  ? "border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]"
                  : "border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
              )}
            >
              {layer.stepLabel}
            </button>
          );
        })}
      </div>

      {/* Plain-English explanation card */}
      <div
        role="tabpanel"
        aria-label={`${activeLayer.stepLabel} ${activeLayer.title} explanation`}
        className="rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--color-border-subtle)] pb-2.5">
          <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
            {activeLayer.stepLabel}: {activeLayer.title}
          </h3>
          <Link
            href={`/docs/${activeLayer.docSlug}`}
            className="text-xs font-medium text-[var(--color-accent-text)] underline underline-offset-4 hover:text-[var(--color-accent-hover)]"
          >
            Read this guide
          </Link>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {activeLayer.summary}
        </p>

        <p className="mt-3 border-t border-[var(--color-border-subtle)] pt-3 text-xs text-[var(--color-text-secondary)]">
          <strong className="font-semibold text-[var(--color-text-primary)]">Key promise: </strong>
          {activeLayer.promise}
        </p>
      </div>
    </div>
  );
}
