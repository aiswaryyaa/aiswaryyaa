import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = { title: "Journey" };

export default function Journey() {
  return <PageIntro title="a route, not a single address" line="this page is on its way" />;
}
