import type { NextConfig } from "next";

const config: NextConfig = {
  // Plain files, so that any static host can serve the site.
  output: "export",
  trailingSlash: true,
  // GitHub Pages serves the site under the repo's name. Remove this line when it
  // moves to its own domain.
  basePath: "/aiswaryyaa",
};

export default config;
