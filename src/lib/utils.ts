import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function titleFromFilename(filename: string): string {
  const base = filename.replace(/\.md$/i, "");
  const special: Record<string, string> = {
    readme: "README",
    adr: "Architecture decisions (ADR)",
    "api-reference": "API reference",
    "failure-cases": "Failure cases",
    "invariants-and-edge-cases": "Invariants & edge cases",
    "production-runbook": "Production runbook",
    "iac-and-permissions": "IaC & permissions",
    overview: "Overview",
    diagrams: "Diagrams",
    "diagrams-code-verified": "Diagrams (code-verified)",
    "business-logic": "Business logic",
    "gap-register": "Gap register",
    "developer-configuration-guide": "Developer configuration",
    "architecture": "Architecture",
    "contributing": "Contributing",
    "governance": "Governance",
    "security": "Security",
    "threat_model": "Threat model",
    "support": "Support",
    "release": "Release",
    "changelog": "Changelog",
    "maintainers": "Maintainers",
  };
  const key = base.toLowerCase();
  if (special[key]) return special[key];
  return base
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}
