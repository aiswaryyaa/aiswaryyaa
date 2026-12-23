"use client";

import { themeKey } from "@/lib/theme";

function switchTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  root.dataset.chosenTheme = theme;
  try {
    localStorage.setItem(themeKey, theme);
  } catch {
    // Storage is blocked: chosenTheme keeps the choice until the page is reloaded.
  }
}

/** Both labels are in the page and CSS shows the right one, so it is correct from the first paint. */
export function ThemeButton() {
  return (
    <button className="theme-button" type="button" onClick={switchTheme}>
      <span className="when-light">
        <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
        </svg>
        <span className="visually-hidden">Switch to dark theme</span>
      </span>
      <span className="when-dark">
        <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
        </svg>
        <span className="visually-hidden">Switch to light theme</span>
      </span>
    </button>
  );
}
