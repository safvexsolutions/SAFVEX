"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Route enter transition, CSS-only.
 * Keying by pathname remounts the wrapper on navigation, replaying the
 * .page-enter keyframe. CSS transforms/opacity run on the compositor
 * thread, so this can never freeze while React hydrates heavy pages —
 * which is exactly what happened with the old JS-driven ink veil.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
