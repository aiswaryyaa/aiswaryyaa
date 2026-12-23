import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { NextLink } from "./NextLink";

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
