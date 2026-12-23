"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Page, PageId } from "@/lib/pages";

const icons: Record<PageId, string> = {
  home: "M3 11l9-7 9 7M6 10v10h12V10",
  journey: "M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 8v4M10 10h4",
  work: "M5 5h14v10H5zM2 19h20",
  "beyond-code":
    "M2 17a4 4 0 1 0 8 0a4 4 0 1 0-8 0M14 17a4 4 0 1 0 8 0a4 4 0 1 0-8 0M6 17l4-8h6l2 8M10 9l3 8H6M9 6h3",
  "travel-stories": "M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM15 8v1M15 12v1M15 15v1",
  "say-hello": "M3 11l18-8-7 18-3-7zM11 14l10-11",
};

/** The menu, with the page being viewed marked. */
export function NavLinks({ pages }: { pages: Page[] }) {
  const current = usePathname();
  return (
    <nav className="nav" aria-label="Pages">
      {pages.map(({ id, href, label }) => (
        <Link key={id} href={href} aria-current={href === current ? "page" : undefined}>
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d={icons[id]} />
          </svg>
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
