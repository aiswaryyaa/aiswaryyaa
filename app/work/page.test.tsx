import { render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { email, project, site } from "@/tests/content";
import Work from "./page";

const { getSite } = vi.hoisted(() => ({ getSite: vi.fn() }));
vi.mock("@/lib/content", () => ({ getSite }));

const work = [
  { company: "Newco", projects: [project({ title: "a shop", role: "Lead", place: "Oslo", from: "Jan 2026", points: ["Sold it", "Fixed it"], tools: "Java, Kafka" })] },
  { company: "Acme", projects: [project({ title: "a platform", to: "Jan 2026" })] },
];
beforeEach(() => getSite.mockReturnValue(site({ work })));

test("shows companies and their projects in the order of the list", () => {
  render(<Work />);
  expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual(["Newco", "Acme"]);
  expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["a shop", "a platform"]);
  expect(screen.getByText("Jan 2026 to now, lead")).toBeTruthy();
});

test("shows everything about a project", () => {
  render(<Work />);
  const card = within(screen.getByRole("article", { name: "a shop" }));
  for (const text of ["Jan 2026 to now", "Lead, Oslo", "Sold it", "Fixed it", "Java, Kafka"]) {
    expect(card.getByText(text)).toBeTruthy();
  }
});

test("leaves no gap where a project has no tools", () => {
  render(<Work />);
  const paragraphs = screen.getByRole("article", { name: "a platform" }).querySelectorAll("p");
  expect([...paragraphs].map((p) => p.textContent)).toEqual(["Jan 2024 to Jan 2026", "Consultant, Pune"]);
});

test("links to the CV and code, and on to Beyond code", () => {
  render(<Work />);
  expect(screen.getByRole("link", { name: /^see my cv/ })).toBeTruthy();
  expect(screen.getByRole("link", { name: /^my code/ })).toBeTruthy();
  expect(screen.getByRole("link", { name: "next: beyond code" })).toBeTruthy();
});

test("removed links leave nothing behind", () => {
  getSite.mockReturnValue(site({ work, links: [email] }));
  render(<Work />);
  expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual(["next: beyond code"]);
});
