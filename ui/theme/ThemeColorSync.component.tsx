"use client";

import { useTheme } from "next-themes";
import { useEffect } from "react";

// Keeps the mobile browser bar in step with the chosen theme, not only the system one.
export default function ThemeColorSync() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (!resolvedTheme) return;
    const bg = getComputedStyle(document.documentElement)
      .getPropertyValue("--background")
      .trim();
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.setAttribute("content", bg);
    }
  }, [resolvedTheme]);

  return null;
}
