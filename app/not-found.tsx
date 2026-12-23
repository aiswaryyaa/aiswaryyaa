import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";

export default function NotFound() {
  return (
    <>
      <PageIntro title="wrong turn" line="there is no page at this address" />
      <Link className="page-link" href="/">
        go home
      </Link>
    </>
  );
}
