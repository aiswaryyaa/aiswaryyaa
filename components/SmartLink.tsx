import type { ReactNode } from "react";

/**
 * A link to anything that isn't one of the site's own pages. Other sites open in a
 * new tab, so that visitors keep their place here, and the link says so. Email doesn't.
 */
export function SmartLink({ address, className, children }: { address: string; className: string; children: ReactNode }) {
  if (!address.startsWith("https://")) {
    return (
      <a className={className} href={address}>
        {children}
      </a>
    );
  }
  return (
    <a className={className} href={address} target="_blank" rel="noopener">
      {children}{" "}
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13 4h7v7M20 4l-9 9M9 5H4v15h15v-5" />
      </svg>
      <span className="visually-hidden">(opens in a new tab)</span>
    </a>
  );
}
