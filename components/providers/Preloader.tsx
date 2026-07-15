"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/animations";

/**
 * Safvex loading logo. Plays once per visit:
 * the gradient S draws itself, the wordmark rises, then the ink veil lifts.
 * Skipped entirely for reduced-motion users and return visits in the same tab.
 */
export default function Preloader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (reduce) return;
    // Once per browser tab session — returning visitors go straight in.
    // The flag is set only AFTER the intro completes; setting it on mount
    // breaks under React StrictMode's dev double-mount (the second mount
    // would skip the hide timer and the veil would stay forever).
    if (sessionStorage.getItem("safvex-loaded")) return;
    setShow(true);
    document.body.style.overflow = "hidden";
    const hide = () => {
      sessionStorage.setItem("safvex-loaded", "1");
      setShow(false);
      document.body.style.overflow = "";
    };
    const t = setTimeout(hide, 1500);
    // Failsafe: whatever happens, never trap the visitor behind the intro.
    const failsafe = setTimeout(hide, 4000);
    return () => {
      clearTimeout(t);
      clearTimeout(failsafe);
      setShow(false);
      document.body.style.overflow = "";
    };
  }, [reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          aria-hidden
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
          exit={{
            y: "-100%",
            transition: { duration: 0.7, ease: EASE_IN_OUT },
          }}
        >
          <div className="flex flex-col items-center">
            <svg
              viewBox="0 0 64 64"
              className="h-20 w-20"
              fill="none"
              role="img"
              aria-label="Safvex logo"
            >
              <defs>
                <linearGradient id="pre-g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#2742F5" />
                  <stop offset="1" stopColor="#7C5CFF" />
                </linearGradient>
              </defs>
              {/* Faint track */}
              <path
                d="M42 20c-2.5-3-6.5-4.5-10.5-4.5C24 15.5 19 19.5 19 25c0 5 4 7.5 10 9l4 1c4.5 1.2 7 2.8 7 6 0 3.8-3.8 6.5-8.8 6.5-4.6 0-8.4-2-10.7-5.5"
                stroke="rgba(250,250,247,0.12)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* Gradient S draws itself */}
              <motion.path
                d="M42 20c-2.5-3-6.5-4.5-10.5-4.5C24 15.5 19 19.5 19 25c0 5 4 7.5 10 9l4 1c4.5 1.2 7 2.8 7 6 0 3.8-3.8 6.5-8.8 6.5-4.6 0-8.4-2-10.7-5.5"
                stroke="url(#pre-g)"
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{
                  pathLength: 1,
                  transition: { duration: 0.85, ease: EASE_OUT, delay: 0.1 },
                }}
              />
            </svg>
            <div className="mt-5 overflow-hidden">
              <motion.p
                className="font-display text-xl font-bold tracking-tight text-paper"
                initial={{ y: "110%" }}
                animate={{
                  y: 0,
                  transition: { duration: 0.5, ease: EASE_OUT, delay: 0.65 },
                }}
              >
                Safvex<span className="text-gradient">.</span>
              </motion.p>
            </div>
            <motion.p
              className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-paper/40"
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { duration: 0.4, delay: 0.9 },
              }}
            >
              Helping businesses grow smarter
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
