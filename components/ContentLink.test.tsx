import { render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { site } from "@/tests/content";
import { ContentLink } from "./ContentLink";

const { getSite } = vi.hoisted(() => ({ getSite: vi.fn() }));
vi.mock("@/lib/content", () => ({ getSite }));

beforeEach(() => getSite.mockReturnValue(site()));

test("opens another site in a new tab, and says so", () => {
  render(<ContentLink id="cv" />);
  const link = screen.getByRole("link", { name: "see my cv (opens in a new tab)" });
  expect(link.getAttribute("href")).toBe("https://example.com/cv");
  expect(link.getAttribute("target")).toBe("_blank");
  expect(link.getAttribute("rel")).toBe("noopener");
});

test("an email address opens the mail app, not a new tab", () => {
  getSite.mockReturnValue(site({ links: [{ id: "cv", label: "email me", address: "mailto:asha@example.com" }] }));
  render(<ContentLink id="cv" />);
  expect(screen.getByRole("link", { name: "email me" }).hasAttribute("target")).toBe(false);
});

test("shows nothing once the link is removed", () => {
  getSite.mockReturnValue(site({ links: null }));
  const { container } = render(<ContentLink id="cv" />);
  expect(container.innerHTML).toBe("");
});
