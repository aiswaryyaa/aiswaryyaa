import { render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { site } from "@/tests/content";
import { ContentLink } from "./ContentLink";

const { getSite } = vi.hoisted(() => ({ getSite: vi.fn() }));
vi.mock("@/lib/content", () => ({ getSite }));

beforeEach(() => getSite.mockReturnValue(site()));

test("shows the link's label and address", () => {
  render(<ContentLink id="cv" />);
  expect(screen.getByRole("link", { name: "see my cv" }).getAttribute("href")).toBe("https://example.com/cv");
});

test("shows nothing once the link is removed", () => {
  getSite.mockReturnValue(site({ links: null }));
  const { container } = render(<ContentLink id="cv" />);
  expect(container.innerHTML).toBe("");
});
