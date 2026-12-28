import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getSearchIndex } from "@/lib/docs";

export const metadata: Metadata = {
  title: {
    default: "Platform Guide — Internal Developer Platform",
    template: "%s | Platform Guide",
  },
  description:
    "Clear, visual guide explaining how our Internal Developer Platform safely delivers and runs software — written for everyone, no engineering background required.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#090e0c",
};

const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const searchEntries = getSearchIndex();

  return (
    <html lang="en" className="dark antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
      </head>
      <body className="min-h-dvh flex flex-col bg-[var(--color-bg-canvas)] text-[var(--color-text-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--color-accent-solid)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--color-text-on-accent)]"
        >
          Skip to main content
        </a>
        <SiteHeader searchEntries={searchEntries} />
        <main id="main-content" className="flex-1 min-w-0">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
