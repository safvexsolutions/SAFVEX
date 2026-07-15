"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/animations";
import Button from "@/components/ui/Button";
import { wa, waMessages } from "@/lib/site";

const links = [
  { href: "/about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#results", label: "Results" },
  { href: "#work", label: "Work" },
  { href: "#packages", label: "Packages" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300",
        scrolled
          ? "bg-paper/80 shadow-[0_1px_0_rgba(11,11,18,0.06)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:px-8"
      >
        <Link
          href="/"
          className="font-display text-xl font-bold tracking-tight text-ink"
          aria-label="Safvex — home"
        >
          Safvex<span className="text-gradient">.</span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            href={wa(waMessages.float)}
            external
            variant="ghost"
            ariaLabel="Chat on WhatsApp"
          >
            WhatsApp
          </Button>
          <Button href="#contact" variant="primary">
            Start your project <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Button>
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: reduce ? 0 : -8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE_OUT } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 flex flex-col bg-paper px-6 pb-8 pt-4 lg:hidden"
          >
            <div className="flex flex-col divide-y divide-line">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { delay: 0.05 * i, duration: 0.35, ease: EASE_OUT },
                  }}
                  className="py-5 font-display text-2xl font-semibold text-ink"
                >
                  {l.label}
                </motion.a>
              ))}
            </div>
            <div className="mt-auto flex flex-col gap-3">
              <Button
                href={wa(waMessages.float)}
                external
                variant="whatsapp"
                size="lg"
                className="w-full"
              >
                Chat on WhatsApp
              </Button>
              <Button href="#contact" size="lg" className="w-full" onClick={() => setOpen(false)}>
                Start a project
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
