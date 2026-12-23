import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = { title: "Say hello" };

export default function SayHello() {
  return <PageIntro title="say hello" line="this page is on its way" />;
}
