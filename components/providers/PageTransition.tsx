"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/animations";

/**
 * Cinematic route transition: an ink veil sweeps up as the new page
 * fades in beneath it. Exit is faster than enter, per motion discipline.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={pathname}>
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.55, ease: EASE_OUT, delay: 0.15 },
          }}
          exit={{ opacity: 0, transition: { duration: 0.2, ease: EASE_OUT } }}
        >
          {children}
        </motion.div>
        {!reduce && (
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-[90] bg-ink"
            initial={{ scaleY: 1 }}
            animate={{
              scaleY: 0,
              transition: { duration: 0.6, ease: EASE_IN_OUT },
            }}
            exit={{ scaleY: 0, transition: { duration: 0.01 } }}
            style={{ transformOrigin: "top" }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}
