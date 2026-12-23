import { render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import NotFound from "./not-found";

const replace = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ replace }) }));

beforeEach(() => {
  replace.mockClear();
  history.replaceState(null, "", "/");
});

test("offers a way back to Home", () => {
  render(<NotFound />);
  expect(screen.getByRole("link", { name: "go home" }).getAttribute("href")).toBe("/");
});

test("a link to a removed trip goes to Travel stories", () => {
  history.replaceState(null, "", "/aiswaryyaa/travel-stories/goa/");
  render(<NotFound />);
  expect(replace).toHaveBeenCalledWith("/travel-stories/");
});

test("any other wrong address stays, so the visitor knows", () => {
  history.replaceState(null, "", "/aiswaryyaa/blog/");
  render(<NotFound />);
  expect(replace).not.toHaveBeenCalled();
});
