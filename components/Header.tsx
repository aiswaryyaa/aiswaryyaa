import Link from "next/link";
import type { Page } from "@/lib/pages";
import { NavLinks } from "./NavLinks";
import { ThemeButton } from "./ThemeButton";

/** The top of every page: skip link, name, menu and theme button. */
export function Header({ name, pages }: { name: string; pages: Page[] }) {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className="header">
        <Link className="header-name" href="/">
          {name.toLowerCase()}
        </Link>
        <NavLinks pages={pages} />
        <ThemeButton />
      </header>
    </>
  );
}
