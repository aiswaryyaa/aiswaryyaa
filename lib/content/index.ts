import { readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { buildSite, type Site } from "./rules";

/** Everything the pages show, read from content/site.yaml and checked. */
export function getSite(): Site {
  const file = path.join(process.cwd(), "content", "site.yaml");
  return buildSite(parse(readFileSync(file, "utf8")));
}
