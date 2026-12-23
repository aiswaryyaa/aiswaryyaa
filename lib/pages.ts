import type { Site } from "./content/rules";

/**
 * The site's pages, in header order. The header, the drawings on Home and the
 * "next" links are all made from this list, so a page is added or removed only here.
 */
export const pages = [
  { id: "home", href: "/", label: "home" },
  { id: "journey", href: "/journey/", label: "journey" },
  { id: "work", href: "/work/", label: "work" },
  { id: "beyond-code", href: "/beyond-code/", label: "beyond code" },
  { id: "travel-stories", href: "/travel-stories/", label: "travel stories" },
  { id: "say-hello", href: "/say-hello/", label: "say hello" },
] as const;

export type Page = (typeof pages)[number];
export type PageId = Page["id"];

/** The pages to offer visitors: Beyond code and Travel stories only while they have something to show. */
export function shownPages({ hobbies, trips }: Site): Page[] {
  return pages.filter(({ id }) => {
    if (id === "beyond-code") return hobbies.length > 0;
    if (id === "travel-stories") return trips.length > 0;
    return true;
  });
}
