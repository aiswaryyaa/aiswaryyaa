/**
 * The site's pages, in header order. The header and the drawings on Home are
 * both made from this list, so a page is added or removed only here.
 */
export const pages = [
  { id: "home", href: "/", label: "home" },
  { id: "journey", href: "/journey/", label: "journey" },
  { id: "work", href: "/work/", label: "work" },
  { id: "beyond-code", href: "/beyond-code/", label: "beyond code" },
  { id: "travel-stories", href: "/travel-stories/", label: "travel stories" },
  { id: "say-hello", href: "/say-hello/", label: "say hello" },
] as const;

export type PageId = (typeof pages)[number]["id"];
