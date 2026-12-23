import { getSite } from "@/lib/content";
import type { LinkId } from "@/lib/content/rules";

/** A link from the content file, by id. Shows nothing if it was removed or hidden there. */
export function ContentLink({ id }: { id: LinkId }) {
  const link = getSite().links[id];
  if (!link) return null;
  return (
    <a className="content-link" href={link.address}>
      {link.label}
    </a>
  );
}
