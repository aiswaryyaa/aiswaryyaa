import { expect, test } from "vitest";
import { getSite } from "./index";

test("the real content file is valid", () => {
  expect(() => getSite()).not.toThrow();
});
