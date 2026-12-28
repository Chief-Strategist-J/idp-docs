import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { slugifyHeading, titleFromFilename } from "./utils";
import { MODULE_DOMAINS, PLATFORM_MODULES } from "./modules";

// Strictly self-contained content root inside idp-docs/ (no parent repo reads).
const CONTENT_DIR = path.join(process.cwd(), "content");

export interface DocHeading {
  level: number;
  text: string;
  id: string;
}

export interface DocItem {
  slug: string;
  title: string;
  section: string;
  order: number;
  summary: string;
  filePath: string;
  sourceLabel: string;
}

export interface DocContent extends DocItem {
  content: string;
  headings: DocHeading[];
  prev?: DocItem;
  next?: DocItem;
  updatedAt?: string;
  frontmatter: Record<string, unknown>;
}

export interface NavGroup {
  title: string;
  items: Array<{
    slug: string;
    title: string;
    subtitle?: string;
  }>;
}

export interface SearchEntry {
  slug: string;
  title: string;
  section: string;
  excerpt: string;
}

const DOMAIN_LABEL_BY_ID = new Map(MODULE_DOMAINS.map((d) => [d.id, d.label]));
const DOMAIN_ORDER_BY_ID = new Map(MODULE_DOMAINS.map((d, i) => [d.id, i + 1]));
const MODULE_BY_ID = new Map(PLATFORM_MODULES.map((m) => [m.id, m]));

function resolveSection(normalizedRel: string): { label: string; groupOrder: number } {
  const parts = normalizedRel.split("/");
  const topFolder = parts[0] || "guides";

  if (topFolder === "guides") {
    return { label: "Start here", groupOrder: 0 };
  }

  if (topFolder === "features" && parts[1]) {
    const modId = parts[1].replace(/\.md$/i, "");
    const mod = MODULE_BY_ID.get(modId);
    if (mod) {
      return {
        label: DOMAIN_LABEL_BY_ID.get(mod.domain) ?? "Capabilities",
        groupOrder: DOMAIN_ORDER_BY_ID.get(mod.domain) ?? 5,
      };
    }
    return { label: "Other topics", groupOrder: 9 };
  }

  if (topFolder === "operations") return { label: "Operations", groupOrder: 7 };
  if (topFolder === "decisions") return { label: "Decisions", groupOrder: 8 };
  return { label: titleFromFilename(topFolder), groupOrder: 10 };
}

function walkMarkdownFiles(dir: string, baseDir: string = dir): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdownFiles(full, baseDir));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
      results.push(path.relative(baseDir, full));
    }
  }
  return results.sort();
}

function extractFirstHeading(markdown: string): string | null {
  const match = markdown.match(/^#\s+(.+)$/m);
  if (!match) return null;
  return match[1].replace(/[`*_]/g, "").trim();
}

export function extractHeadings(markdown: string): DocHeading[] {
  const lines = markdown.split(/\r?\n/);
  const headings: DocHeading[] = [];
  let inFence = false;
  const counts = new Map<string, number>();

  for (const line of lines) {
    if (/^```/.test(line.trim())) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (!match) continue;
    const level = match[1].length;
    const rawText = match[2].replace(/[`*_[\]()]/g, "").replace(/#+\s*$/, "").trim();
    if (!rawText) continue;
    const base = slugifyHeading(rawText);
    const seen = counts.get(base) ?? 0;
    counts.set(base, seen + 1);
    headings.push({
      level,
      text: rawText,
      id: seen === 0 ? base : `${base}-${seen}`,
    });
  }
  return headings;
}

export function getAllDocs(): DocItem[] {
  const files = walkMarkdownFiles(CONTENT_DIR);
  const items: DocItem[] = files.map((rel) => {
    const normalized = rel.replace(/\\/g, "/");
    const slug = normalized.replace(/\.md$/i, "");
    const abs = path.join(CONTENT_DIR, rel);
    const sectionMeta = resolveSection(normalized);

    let title = titleFromFilename(path.basename(rel));
    let order = 50;
    let summary = "";

    try {
      const raw = fs.readFileSync(abs, "utf8");
      const parsed = matter(raw);
      if (typeof parsed.data?.title === "string" && parsed.data.title.trim()) {
        title = parsed.data.title.trim();
      } else {
        title = extractFirstHeading(parsed.content) || title;
      }
      if (typeof parsed.data?.order === "number") {
        order = parsed.data.order;
      }
      if (typeof parsed.data?.summary === "string") {
        summary = parsed.data.summary.trim();
      }
    } catch {
      // keep defaults
    }

    return {
      slug,
      title,
      section: sectionMeta.label,
      order: sectionMeta.groupOrder * 1000 + order,
      summary,
      filePath: abs,
      sourceLabel: `content/${normalized}`,
    };
  });

  return items.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export function getDocBySlug(slugParts: string[]): DocContent | null {
  const targetSlug = slugParts.join("/").replace(/\/$/, "");
  const all = getAllDocs();
  const idx = all.findIndex((d) => d.slug === targetSlug);
  if (idx === -1) return null;

  const item = all[idx];
  const resolved = path.resolve(item.filePath);
  if (!resolved.startsWith(CONTENT_DIR + path.sep)) return null;

  const raw = fs.readFileSync(resolved, "utf8");
  const parsed = matter(raw);
  const content = parsed.content;

  let updatedAt: string | undefined;
  try {
    updatedAt =
      typeof parsed.data?.updated === "string"
        ? parsed.data.updated
        : fs.statSync(resolved).mtime.toISOString().slice(0, 10);
  } catch {
    updatedAt = undefined;
  }

  return {
    ...item,
    content,
    headings: extractHeadings(content),
    prev: idx > 0 ? all[idx - 1] : undefined,
    next: idx < all.length - 1 ? all[idx + 1] : undefined,
    updatedAt,
    frontmatter: parsed.data as Record<string, unknown>,
  };
}

export function getDocsNav(): NavGroup[] {
  const all = getAllDocs();
  const groupOrder = [
    "Start here",
    ...MODULE_DOMAINS.map((d) => d.label),
    "Operations",
    "Decisions",
    "Other topics",
  ];
  const map = new Map<string, DocItem[]>();

  for (const doc of all) {
    if (!map.has(doc.section)) map.set(doc.section, []);
    map.get(doc.section)!.push(doc);
  }

  const orderedKeys = [
    ...groupOrder.filter((k) => map.has(k)),
    ...Array.from(map.keys()).filter((k) => !groupOrder.includes(k)),
  ];

  return orderedKeys.map((title) => ({
    title,
    items: (map.get(title) ?? []).map((d) => ({
      slug: d.slug,
      title: d.title,
    })),
  }));
}

export function getFeatureDocArtifacts(featureId: string): Array<{ slug: string; label: string }> {
  const all = getAllDocs();
  return all
    .filter((d) => d.slug === `features/${featureId}` || d.slug.startsWith(`features/${featureId}/`))
    .map((d) => ({
      slug: d.slug,
      label: d.slug === `features/${featureId}` ? "Guide" : titleFromFilename(path.basename(d.filePath)),
    }));
}

export function getSearchIndex(): SearchEntry[] {
  const all = getAllDocs();
  return all.map((item) => {
    let excerpt = item.summary;
    if (!excerpt) {
      try {
        const raw = fs.readFileSync(item.filePath, "utf8");
        const parsed = matter(raw);
        const plain = parsed.content
          .replace(/^#.*$/gm, "")
          .replace(/```[\s\S]*?```/g, "")
          .replace(/[#>*_`[\]()]/g, " ")
          .replace(/\s+/g, " ")
          .trim();
        excerpt = plain.slice(0, 150) + (plain.length > 150 ? "…" : "");
      } catch {
        excerpt = item.sourceLabel;
      }
    }
    return {
      slug: item.slug,
      title: item.title,
      section: item.section,
      excerpt,
    };
  });
}

export function getDocStats() {
  const all = getAllDocs();
  const documentedFeatures = all.filter((d) => d.slug.startsWith("features/")).length;
  const guides = all.filter((d) => d.slug.startsWith("guides/")).length;
  const operations = all.filter((d) => d.slug.startsWith("operations/")).length;
  return {
    totalDocs: all.length,
    documentedFeatures,
    guides,
    operations,
  };
}

export function resolveDocLink(href: string | undefined, currentSlug: string): string | undefined {
  if (!href) return undefined;
  if (/^(https?:|mailto:|#|\/)/i.test(href)) return href;

  const [rawPath, hash] = href.split("#");
  const suffix = hash ? `#${hash}` : "";

  if (rawPath.toLowerCase().endsWith(".md")) {
    const dir = path.posix.dirname(currentSlug);
    const joined = path.posix.normalize(path.posix.join(dir === "." ? "" : dir, rawPath));
    return `/docs/${joined.replace(/\.md$/i, "")}${suffix}`;
  }

  return href;
}
