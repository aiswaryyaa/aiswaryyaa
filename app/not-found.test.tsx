import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import NotFound from "./not-found";

test("offers a way back to Home", () => {
  render(<NotFound />);
  expect(screen.getByRole("link", { name: "go home" }).getAttribute("href")).toBe("/");
});
