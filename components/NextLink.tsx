import Link from "next/link";
import { pages, type PageId } from "@/lib/pages";

/** Leads on to the page that follows in the menu. Shows nothing after the last one. */
export function NextLink({ after }: { after: PageId }) {
  const next = pages[pages.findIndex((page) => page.id === after) + 1];
  if (!next) return null;
  return (
    <Link className="page-link" href={next.href}>
      next: {next.label}
    </Link>
  );
}
