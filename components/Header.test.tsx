import { render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { shownPages } from "@/lib/pages";
import { site } from "@/tests/content";
import { Header } from "./Header";

const { usePathname } = vi.hoisted(() => ({ usePathname: vi.fn() }));
vi.mock("next/navigation", () => ({ usePathname }));

beforeEach(() => usePathname.mockReturnValue("/"));

test("starts with a skip link to the content", () => {
  render(<Header name="Asha Rao" pages={shownPages(site())} />);
  const [first] = screen.getAllByRole("link");
  expect(first.textContent).toBe("Skip to content");
  expect(first.getAttribute("href")).toBe("#content");
});

test("shows her name as a link to Home", () => {
  render(<Header name="Asha Rao" pages={shownPages(site())} />);
  expect(screen.getByRole("link", { name: "asha rao" }).getAttribute("href")).toBe("/");
});

test("lists the six pages in order", () => {
  render(<Header name="Asha Rao" pages={shownPages(site())} />);
  const links = within(screen.getByRole("navigation", { name: "Pages" })).getAllByRole("link");
  expect(links.map((link) => link.textContent)).toEqual([
    "home", "journey", "work", "beyond code", "travel stories", "say hello",
  ]);
});

test("marks only the page being viewed", () => {
  usePathname.mockReturnValue("/work/");
  render(<Header name="Asha Rao" pages={shownPages(site())} />);
  expect(screen.getAllByRole("link", { current: "page" }).map((link) => link.textContent)).toEqual(["work"]);
});

test("a page without content leaves the menu", () => {
  render(<Header name="Asha Rao" pages={shownPages(site({ trips: null }))} />);
  const links = within(screen.getByRole("navigation", { name: "Pages" })).getAllByRole("link");
  expect(links.map((link) => link.textContent)).toEqual(["home", "journey", "work", "beyond code", "say hello"]);
});
