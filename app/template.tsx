"use client";

import { useEffect, useState, type ReactNode } from "react";

let visited = false;

/** Turns the page in when the visitor moves between pages, but not on the first load, which stays fast. */
export default function Template({ children }: { children: ReactNode }) {
  const [turn] = useState(visited);
  useEffect(() => {
    visited = true;
  }, []);
  return <div className={turn ? "page page-turn" : "page"}>{children}</div>;
}
