import { getSite } from "@/lib/content";
import type { LinkId } from "@/lib/content/rules";

/**
 * A link from the content file, by id. Shows nothing if it was removed or hidden there.
 * Other sites open in a new tab, so that visitors keep their place here, and the link says so.
 */
export function ContentLink({ id }: { id: LinkId }) {
  const link = getSite().links[id];
  if (!link) return null;
  if (!link.address.startsWith("https://")) {
    return (
      <a className="content-link" href={link.address}>
        {link.label}
      </a>
    );
  }
  return (
    <a className="content-link" href={link.address} target="_blank" rel="noopener">
      {link.label}{" "}
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13 4h7v7M20 4l-9 9M9 5H4v15h15v-5" />
      </svg>
      <span className="visually-hidden">(opens in a new tab)</span>
    </a>
  );
}
