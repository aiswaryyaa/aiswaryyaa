import Link from "next/link";
import { NavLinks } from "./NavLinks";
import { ThemeButton } from "./ThemeButton";

/** The top of every page: skip link, name, menu and theme button. */
export function Header({ name }: { name: string }) {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className="header">
        <Link className="header-name" href="/">
          {name.toLowerCase()}
        </Link>
        <NavLinks />
        <ThemeButton />
      </header>
    </>
  );
}
