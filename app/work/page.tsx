import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  return <PageIntro title="things i’ve built" line="this page is on its way" />;
}
