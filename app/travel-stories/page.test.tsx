import { render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { email, site } from "@/tests/content";
import TravelStories from "./page";

const { getSite } = vi.hoisted(() => ({ getSite: vi.fn() }));
vi.mock("@/lib/content", () => ({ getSite }));
const replace = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ replace }) }));

beforeEach(() => getSite.mockReturnValue(site()));

test("shows a boarding pass for each trip, in order", () => {
  render(<TravelStories />);
  const passes = screen.getAllByRole("listitem");
  expect(passes.map((pass) => within(pass).getByRole("heading", { level: 2 }).textContent)).toEqual(["Hampi", "Bali"]);
  expect(within(passes[0]).getByText("India")).toBeTruthy();
  expect(within(passes[0]).getByText("ruins and boulders")).toBeTruthy();
  for (const pass of passes) expect(pass.querySelector("svg")).not.toBeNull();
});

test("the airline has her first name", () => {
  render(<TravelStories />);
  expect(screen.getAllByText("Asha air")).toHaveLength(2);
});

test("links to Instagram, and on to Say hello", () => {
  render(<TravelStories />);
  expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual(["https://www.example.com/trips/", "/say-hello"]);
});

test("without the Instagram link, nothing is left behind", () => {
  getSite.mockReturnValue(site({ links: [email] }));
  render(<TravelStories />);
  expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual(["next: say hello"]);
});

test("without any trips, an old link to the page goes Home", () => {
  getSite.mockReturnValue(site({ trips: null }));
  render(<TravelStories />);
  expect(replace).toHaveBeenCalledWith("/");
  expect(screen.getByRole("link", { name: "go home" }).getAttribute("href")).toBe("/");
});
