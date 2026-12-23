import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import Template from "./template";

test("turns the page when moving between pages, but not on the first load", () => {
  const first = render(<Template>one</Template>);
  expect(first.container.querySelector(".page-turn")).toBeNull();
  first.unmount();
  const second = render(<Template>two</Template>);
  expect(second.container.querySelector(".page-turn")).not.toBeNull();
});
