import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = { title: "Travel stories" };

export default function TravelStories() {
  return <PageIntro title="travel stories" line="this page is on its way" />;
}
