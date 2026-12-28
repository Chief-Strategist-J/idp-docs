import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getSearchIndex } from "@/lib/docs";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display-family",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body-family",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-family",
  display: "swap",
});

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const searchEntries = getSearchIndex();

  return (
    <html
      lang="en"
      className={`dark ${bricolageGrotesque.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} antialiased`}
    >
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
