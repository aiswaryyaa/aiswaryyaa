import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = { title: "Beyond code" };

export default function BeyondCode() {
  return <PageIntro title="when i’m not coding" line="this page is on its way" />;
}
