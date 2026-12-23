import { expect, test, vi } from "vitest";
import { themeKey, themeScript } from "./theme";

/** Runs the script on a device with the given setting. Returns a way to change that setting. */
function runOn(device: "light" | "dark") {
  let changed = () => {};
  const media = { matches: device === "dark", addEventListener: (_: string, listener: () => void) => (changed = listener) };
  vi.stubGlobal("matchMedia", () => media);
  new Function(themeScript)();
  return (next: "light" | "dark") => {
    media.matches = next === "dark";
    changed();
  };
}
const theme = () => document.documentElement.dataset.theme;

test("follows the device, also when it changes", () => {
  const switchDevice = runOn("dark");
  expect(theme()).toBe("dark");
  switchDevice("light");
  expect(theme()).toBe("light");
});

test("a saved choice wins over the device", () => {
  localStorage.setItem(themeKey, "light");
  const switchDevice = runOn("dark");
  expect(theme()).toBe("light");
  switchDevice("dark");
  expect(theme()).toBe("light");
});

test("still follows the device when storage is blocked", () => {
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  runOn("dark");
  expect(theme()).toBe("dark");
});
