import Link from "next/link";
import { PageIntro } from "./PageIntro";

/** For an address with nothing at it. */
export function WrongTurn() {
  return (
    <>
      <PageIntro title="wrong turn" line="there is no page at this address" />
      <Link className="page-link" href="/">
        go home
      </Link>
    </>
  );
}
