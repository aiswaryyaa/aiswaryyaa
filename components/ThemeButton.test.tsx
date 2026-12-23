import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { themeKey } from "@/lib/theme";
import { ThemeButton } from "./ThemeButton";

const root = document.documentElement;

test("switches the theme and remembers the choice", () => {
  root.dataset.theme = "light";
  render(<ThemeButton />);
  fireEvent.click(screen.getByRole("button"));
  expect(root.dataset.theme).toBe("dark");
  expect(localStorage.getItem(themeKey)).toBe("dark");
  fireEvent.click(screen.getByRole("button"));
  expect(root.dataset.theme).toBe("light");
  expect(localStorage.getItem(themeKey)).toBe("light");
});

test("still switches when storage is blocked", () => {
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  root.dataset.theme = "light";
  render(<ThemeButton />);
  fireEvent.click(screen.getByRole("button"));
  expect(root.dataset.theme).toBe("dark");
});
