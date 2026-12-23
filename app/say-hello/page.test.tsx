import { render, screen, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { site } from "@/tests/content";
import SayHello from "./page";

vi.mock("@/lib/content", () => ({ getSite: () => site() }));

test("shows a card for each contact, with what it is for", () => {
  render(<SayHello />);
  const cards = screen.getAllByRole("listitem");
  expect(cards.map((card) => within(card).getByRole("heading", { level: 2 }).textContent)).toEqual([
    "email me", expect.stringContaining("follow my trips"),
  ]);
  expect(within(cards[0]).getByText("for work")).toBeTruthy();
  expect(within(cards[0]).getByText("asha@example.com")).toBeTruthy();
  expect(within(cards[1]).getByText("for travel")).toBeTruthy();
});

test("email opens the mail app, and other sites open in a new tab", () => {
  render(<SayHello />);
  const mail = screen.getByRole("link", { name: "email me" });
  expect(mail.getAttribute("href")).toBe("mailto:asha@example.com");
  expect(mail.hasAttribute("target")).toBe(false);
  const trips = screen.getByRole("link", { name: "follow my trips (opens in a new tab)" });
  expect(trips.getAttribute("target")).toBe("_blank");
});

test("shows her own line at the top", () => {
  render(<SayHello />);
  expect(screen.getByText("write any time")).toBeTruthy();
});
