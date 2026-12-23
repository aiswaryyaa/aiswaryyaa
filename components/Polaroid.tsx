import type { ReactNode } from "react";

/** A white photo frame with a handwritten caption. The picture goes inside. */
export function Polaroid({ caption, children }: { caption: ReactNode; children: ReactNode }) {
  return (
    <figure className="polaroid">
      {children}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
