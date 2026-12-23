import { render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { email, site } from "@/tests/content";
import BeyondCode from "./page";

const { getSite } = vi.hoisted(() => ({ getSite: vi.fn() }));
vi.mock("@/lib/content", () => ({ getSite }));

beforeEach(() => getSite.mockReturnValue(site()));

test("shows a polaroid with a picture for each hobby, in order", () => {
  render(<BeyondCode />);
  const polaroids = screen.getAllByRole("figure");
  expect(polaroids.map((polaroid) => polaroid.textContent)).toEqual([
    "then cycling", expect.stringContaining("i draw too"), "chess",
  ]);
  for (const polaroid of polaroids) expect(polaroid.querySelector("svg")).not.toBeNull();
});

test("a hobby with a link says where it goes and opens a new tab", () => {
  render(<BeyondCode />);
  const link = screen.getByRole("link", { name: "i draw too, see my artwork (opens in a new tab)" });
  expect(link.getAttribute("href")).toBe("https://example.com/art");
  expect(link.getAttribute("target")).toBe("_blank");
});

test("a hobby whose link was removed stays, without a link", () => {
  getSite.mockReturnValue(site({ links: [email] }));
  render(<BeyondCode />);
  expect(screen.getByText("i draw too")).toBeTruthy();
  expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual(["next: travel stories"]);
});
