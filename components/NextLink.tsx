import Link from "next/link";
import { getSite } from "@/lib/content";
import { pages, shownPages, type PageId } from "@/lib/pages";

/** Leads on to the page that follows in the menu. Shows nothing after the last one. */
export function NextLink({ after }: { after: PageId }) {
  const position = pages.findIndex((page) => page.id === after);
  const next = shownPages(getSite()).find((page) => pages.indexOf(page) > position);
  if (!next) return null;
  return (
    <Link className="page-link" href={next.href}>
      next: {next.label}
    </Link>
  );
}
