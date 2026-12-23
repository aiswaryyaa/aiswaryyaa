"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Sends the visitor on to another page. With `from`, only if that is part of the address. */
export function Redirect({ to, from }: { to: string; from?: string }) {
  const router = useRouter();
  useEffect(() => {
    if (!from || window.location.pathname.includes(from)) router.replace(to);
  }, [router, to, from]);
  return null;
}
