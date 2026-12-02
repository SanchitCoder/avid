"use client";
import { useEffect, useState } from "react";

// Set after the first paint, so only client-side navigations fade (never the first load).
let navigated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const [animate] = useState(() => navigated);
  useEffect(() => { navigated = true; }, []);
  return <div className={animate ? "page-enter" : undefined}>{children}</div>;
}
