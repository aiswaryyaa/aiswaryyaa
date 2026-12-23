import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { themeKey, themeScript } from "@/lib/theme";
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

test("with storage blocked, a choice survives a change on the device", () => {
  for (const method of ["getItem", "setItem"] as const) {
    vi.spyOn(Storage.prototype, method).mockImplementation(() => {
      throw new Error("blocked");
    });
  }
  let deviceChanged = () => {};
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener: (_: string, listener: () => void) => (deviceChanged = listener) }));
  new Function(themeScript)();
  render(<ThemeButton />);
  fireEvent.click(screen.getByRole("button"));
  deviceChanged();
  expect(root.dataset.theme).toBe("light");
});
