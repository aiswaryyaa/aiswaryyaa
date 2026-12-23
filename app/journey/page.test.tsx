import { render, screen, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { site } from "@/tests/content";
import Journey from "./page";

vi.mock("@/lib/content", () => ({ getSite: () => site() }));

test("says where she is from and where she is now", () => {
  render(<Journey />);
  expect(screen.getByText("born in goa, now in oslo")).toBeTruthy();
});

test("shows each stop in order, then the next one", () => {
  render(<Journey />);
  const cities = screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent);
  expect(cities).toEqual(["Pune", "Oslo", "Next stop?"]);
  expect(screen.getByText("First.")).toBeTruthy();
  expect(screen.getByText("Anywhere warm.")).toBeTruthy();
});

test("marks only the current stop as here now", () => {
  render(<Journey />);
  const marked = screen.getAllByRole("listitem").filter((item) => within(item).queryByText("here now"));
  expect(marked.map((item) => within(item).getByRole("heading").textContent)).toEqual(["Oslo"]);
});

test("leads on to Work", () => {
  render(<Journey />);
  expect(screen.getByRole("link", { name: "next: work" }).getAttribute("href")).toBe("/work");
});
