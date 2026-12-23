import { getSite } from "@/lib/content";
import type { LinkId } from "@/lib/content/rules";
import { SmartLink } from "./SmartLink";

/** A link from the content file, by id. Shows nothing if it was removed or hidden there. */
export function ContentLink({ id }: { id: LinkId }) {
  const link = getSite().links[id];
  if (!link) return null;
  return (
    <SmartLink className="content-link" address={link.address}>
      {link.label}
    </SmartLink>
  );
}
