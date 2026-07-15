"use client";

import { useRef, useCallback } from "react";
import {
  useMotionValue,
  useSpring,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

/**
 * Magnetic hover effect: the element leans toward the cursor with spring
 * physics. Disabled for touch devices and reduced-motion users.
 */
export function useMagnetic(strength = 0.3) {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x: MotionValue<number> = useSpring(rawX, {
    stiffness: 300,
    damping: 22,
    mass: 0.5,
  });
  const y: MotionValue<number> = useSpring(rawY, {
    stiffness: 300,
    damping: 22,
    mass: 0.5,
  });

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (reduce || e.pointerType !== "mouse" || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      rawX.set((e.clientX - (rect.left + rect.width / 2)) * strength);
      rawY.set((e.clientY - (rect.top + rect.height / 2)) * strength);
    },
    [rawX, rawY, strength, reduce]
  );

  const onPointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return { ref, x, y, onPointerMove, onPointerLeave };
}
