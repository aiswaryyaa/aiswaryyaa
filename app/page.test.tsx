import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { site } from "@/tests/content";
import Home from "./page";

vi.mock("@/lib/content", () => ({ getSite: () => site() }));

test("shows the photo with its description, and the role line", () => {
  render(<Home />);
  expect(screen.getByRole("img", { name: "Asha smiling" })).toBeTruthy();
  expect(screen.getByText("developer (consultant) at acme, oslo")).toBeTruthy();
});

test("marks each greeting with its language", () => {
  render(<Home />);
  const languages = ["നമസ്കാരം", "નમસ્તે", "வணக்கம்", "नमस्कार", "ನಮಸ್ಕಾರ"].map((word) => screen.getByText(word).lang);
  expect(languages).toEqual(["ml", "gu", "ta", "mr", "kn"]);
});

test("the drawings link to the other five pages", () => {
  render(<Home />);
  // The closing slash is added in a real build, which `npm run check` covers.
  expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
    "/journey", "/work", "/beyond-code", "/travel-stories", "/say-hello",
  ]);
  expect(screen.getByRole("link", { name: "travel stories" })).toBeTruthy();
});
