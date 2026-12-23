import { render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { site } from "@/tests/content";
import { NextLink } from "./NextLink";

const { getSite } = vi.hoisted(() => ({ getSite: vi.fn() }));
vi.mock("@/lib/content", () => ({ getSite }));

beforeEach(() => getSite.mockReturnValue(site()));

test("links to the page that follows in the menu", () => {
  render(<NextLink after="beyond-code" />);
  expect(screen.getByRole("link", { name: "next: travel stories" }).getAttribute("href")).toBe("/travel-stories");
});

test("stays in the same tab", () => {
  render(<NextLink after="work" />);
  expect(screen.getByRole("link").hasAttribute("target")).toBe(false);
});

test("shows nothing after the last page", () => {
  const { container } = render(<NextLink after="say-hello" />);
  expect(container.innerHTML).toBe("");
});

test("skips pages without content", () => {
  getSite.mockReturnValue(site({ hobbies: null, trips: null }));
  render(<NextLink after="work" />);
  expect(screen.getByRole("link", { name: "next: say hello" })).toBeTruthy();
});
