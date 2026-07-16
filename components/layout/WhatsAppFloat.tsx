"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { wa, waMessages } from "@/lib/site";
import { EASE_OUT } from "@/lib/animations";

/** Floating WhatsApp CTA — appears after the visitor scrolls past the hero. */
export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={wa(waMessages.float)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Safvex on WhatsApp"
          initial={{ opacity: 0, scale: reduce ? 1 : 0.9, y: reduce ? 0 : 12 }}
          animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: EASE_OUT } }}
          exit={{ opacity: 0, scale: reduce ? 1 : 0.95, transition: { duration: 0.15 } }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-ink shadow-lift md:bottom-8 md:right-8"
        >
          <MessageCircle className="h-6 w-6" aria-hidden />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
