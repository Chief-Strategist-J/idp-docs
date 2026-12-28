import React from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { slugifyHeading } from "@/lib/utils";
import { resolveDocLink } from "@/lib/docs";
import { MermaidDiagram } from "./mermaid-diagram";
import {
  OperationsHealthDiagram,
  PlatformOverviewDiagram,
  SafetyCheckpointsDiagram,
} from "./visual-diagrams";

interface MarkdownRendererProps {
  content: string;
  currentSlug: string;
}

function getNodeText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(getNodeText).join("");
  if (React.isValidElement(node)) {
    const props = node.props as { children?: React.ReactNode };
    return getNodeText(props.children);
  }
  return "";
}

export function MarkdownRenderer({ content, currentSlug }: MarkdownRendererProps) {
  const seenIds = new Map<string, number>();

  function nextId(children: React.ReactNode): string {
    const base = slugifyHeading(getNodeText(children));
    const count = seenIds.get(base) ?? 0;
    seenIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  }

  return (
    <div className="idp-prose min-w-0">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2({ children }) {
            const id = nextId(children);
            return (
              <h2 id={id} className="group scroll-mt-24">
                <a href={`#${id}`} className="!no-underline text-inherit hover:!underline">
                  {children}
                </a>
              </h2>
            );
          },
          h3({ children }) {
            const id = nextId(children);
            return (
              <h3 id={id} className="group scroll-mt-24">
                <a href={`#${id}`} className="!no-underline text-inherit hover:!underline">
                  {children}
                </a>
              </h3>
            );
          },
          a({ href, children }) {
            const resolved = resolveDocLink(href, currentSlug);
            if (!resolved) return <span>{children}</span>;
            if (resolved.startsWith("/")) {
              return <Link href={resolved}>{children}</Link>;
            }
            if (resolved.startsWith("#")) {
              return <a href={resolved}>{children}</a>;
            }
            return (
              <a href={resolved} target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            );
          },
          pre({ children }) {
            if (React.isValidElement(children)) {
              const props = children.props as { className?: string; children?: React.ReactNode };
              if (props.className && props.className.includes("language-mermaid")) {
                return <MermaidDiagram chart={getNodeText(props.children)} />;
              }
            }
            // Do not display raw code dumps in non-technical documentation views.
            return (
              <div className="my-5 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] px-4 py-3 text-sm text-[var(--color-text-secondary)]">
                {getNodeText(children)}
              </div>
            );
          },
          p({ node, children }) {
            // Unwrap standalone markdown images so block-level <figure> never nests inside <p>.
            const hasOnlyImage =
              node?.children?.length === 1 &&
              node.children[0].type === "element" &&
              node.children[0].tagName === "img";
            if (hasOnlyImage) {
              return <>{children}</>;
            }
            return <p>{children}</p>;
          },
          img({ src, alt }) {
            if (!src) return null;
            if (typeof src === "string" && src.includes("hero-platform-overview")) {
              return <PlatformOverviewDiagram />;
            }
            if (typeof src === "string" && src.includes("flow-approval-safety")) {
              return <SafetyCheckpointsDiagram />;
            }
            if (typeof src === "string" && src.includes("flow-operations-health")) {
              return <OperationsHealthDiagram />;
            }
            return (
              <figure className="my-7 overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)]">
                <img
                  src={src}
                  alt={alt ?? ""}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full !my-0 !rounded-none !outline-none"
                />
                {alt && (
                  <figcaption className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] px-4 py-2.5 text-xs text-[var(--color-text-secondary)]">
                    {alt}
                  </figcaption>
                )}
              </figure>
            );
          },
          table({ children }) {
            return (
              <div
                tabIndex={0}
                role="region"
                aria-label="Scrollable documentation table"
                className="my-5 overflow-x-auto rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)]"
              >
                <table className="!my-0">{children}</table>
              </div>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
