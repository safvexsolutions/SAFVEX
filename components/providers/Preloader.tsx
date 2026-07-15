"use client";

import { useState, useEffect } from "react";

/**
 * Safvex loading logo — CSS-animated so it stays butter-smooth even while
 * the main thread is busy hydrating the page behind it. Plays once per
 * browser tab session; skipped for reduced-motion users. Multiple timers
 * plus a hard failsafe guarantee it can never trap the visitor.
 */
export default function Preloader() {
  const [phase, setPhase] = useState<"hidden" | "showing" | "leaving">(
    "hidden"
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (sessionStorage.getItem("safvex-loaded")) return;

    setPhase("showing");
    document.body.style.overflow = "hidden";

    const done = () => {
      sessionStorage.setItem("safvex-loaded", "1");
      setPhase("hidden");
      document.body.style.overflow = "";
    };

    const tLeave = setTimeout(() => setPhase("leaving"), 1200);
    const tDone = setTimeout(done, 1750);
    const failsafe = setTimeout(done, 4000);

    return () => {
      clearTimeout(tLeave);
      clearTimeout(tDone);
      clearTimeout(failsafe);
      setPhase("hidden");
      document.body.style.overflow = "";
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      aria-hidden
      className={`preloader ${phase === "leaving" ? "preloader-leaving" : ""}`}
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
          <path
            d="M42 20c-2.5-3-6.5-4.5-10.5-4.5C24 15.5 19 19.5 19 25c0 5 4 7.5 10 9l4 1c4.5 1.2 7 2.8 7 6 0 3.8-3.8 6.5-8.8 6.5-4.6 0-8.4-2-10.7-5.5"
            stroke="rgba(250,250,247,0.12)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            className="preloader-s"
            pathLength={100}
            d="M42 20c-2.5-3-6.5-4.5-10.5-4.5C24 15.5 19 19.5 19 25c0 5 4 7.5 10 9l4 1c4.5 1.2 7 2.8 7 6 0 3.8-3.8 6.5-8.8 6.5-4.6 0-8.4-2-10.7-5.5"
            stroke="url(#pre-g)"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
        <div className="preloader-word mt-5">
          <span className="font-display text-xl font-bold tracking-tight text-paper">
            Safvex<span className="text-gradient">.</span>
          </span>
        </div>
        <p className="preloader-tag mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-paper/40">
          Helping businesses grow smarter
        </p>
      </div>
    </div>
  );
}
