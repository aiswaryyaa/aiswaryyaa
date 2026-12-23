import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Caveat, Courier_Prime } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { getSite } from "@/lib/content";
import { shownPages } from "@/lib/pages";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const handwriting = Caveat({ subsets: ["latin"], weight: "700", variable: "--font-caveat" });
const typewriter = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-courier" });
const body = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-atkinson" });

export function generateMetadata(): Metadata {
  const { profile } = getSite();
  return {
    title: { default: profile.name, template: `%s, ${profile.name}` },
    description: `The work, journey, hobbies and travels of ${profile.name}, ${profile.jobTitle}.`,
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const site = getSite();
  return (
    // The theme script changes <html> before React starts, which React would otherwise report.
    <html
      lang="en"
      className={`${handwriting.variable} ${typewriter.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Header name={site.profile.name} pages={shownPages(site)} />
        <main id="content" tabIndex={-1}>
          {children}
        </main>
      </body>
    </html>
  );
}
