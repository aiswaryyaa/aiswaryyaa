export const themeKey = "portfolio-theme";

/**
 * Runs in the page's head, before anything shows, so the wrong theme never
 * flashes. Uses the visitor's saved choice, or else follows their device.
 */
export const themeScript = `(() => {
  const root = document.documentElement;
  const device = matchMedia("(prefers-color-scheme: dark)");
  const saved = () => { try { return localStorage.getItem("${themeKey}"); } catch { return null; } };
  const apply = () => { root.dataset.theme = saved() || root.dataset.chosenTheme || (device.matches ? "dark" : "light"); };
  apply();
  device.addEventListener("change", apply);
})();`;
