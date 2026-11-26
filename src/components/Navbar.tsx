"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { CONTACT, NAV_LINKS } from "@/lib/constants";
import { useBooking } from "@/context/BookingContext";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return (
    pathname === href || (href.startsWith("/#") && pathname === "/")
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`safe-top fixed inset-x-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled || open
          ? "border-b border-white/10 bg-ink/80 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-2 px-[max(0.75rem,env(safe-area-inset-left,0px))] pr-[max(0.75rem,env(safe-area-inset-right,0px))] min-[380px]:h-16 min-[380px]:px-4 sm:h-20 sm:gap-3 sm:px-6 md:h-24 lg:px-8">
        <Logo className="min-w-0 flex-1" />

        {/* Desktop / large tablet landscape — full inline menu */}
        <nav
          className="hidden min-w-0 items-center justify-end gap-0.5 xl:gap-1 lg:flex"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-2 py-2 text-[11px] font-medium tracking-wide transition xl:px-3 xl:text-[13px] ${
                  active
                    ? "bg-white/5 text-gold"
                    : "text-cream/70 hover:bg-white/5 hover:text-cream"
                }`}
              >
                <span className="xl:hidden">{link.short}</span>
                <span className="hidden xl:inline">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <a
            href={CONTACT.phones[0].href}
            className="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-white/10 px-2.5 text-xs text-cream/80 transition hover:border-gold/40 hover:text-gold min-[400px]:px-3 lg:hidden"
            aria-label={`Call ${CONTACT.phones[0].label}`}
          >
            <Phone className="h-4 w-4" />
            <span className="hidden min-[420px]:inline">Call</span>
          </a>

          <button
            type="button"
            onClick={openBooking}
            className="btn-3d book-pulse hidden min-h-11 items-center rounded-full bg-gold px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink sm:inline-flex"
          >
            Book Now
          </button>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-cream lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Phone / tablet drawer — full canvas overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-ink/70 backdrop-blur-md"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            />

            <motion.div
              id={menuId}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 34 }}
              className="safe-top safe-bottom absolute inset-y-0 right-0 flex w-[min(100vw,22rem)] flex-col border-l border-white/10 bg-ink-elevated shadow-[-20px_0_60px_rgba(0,0,0,0.55)]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/8 px-4 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                  Menu
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-cream"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav
                className="flex flex-1 flex-col gap-1 overflow-y-auto overscroll-contain px-3 py-4"
                aria-label="Mobile"
              >
                {NAV_LINKS.map((link) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`rounded-xl px-4 py-3.5 text-base transition ${
                        active
                          ? "bg-gold/15 font-semibold text-gold"
                          : "text-cream/90 hover:bg-white/5 hover:text-gold"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="space-y-2 border-t border-white/8 px-4 py-4">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openBooking();
                  }}
                  className="flex min-h-12 w-full items-center justify-center rounded-full bg-gold px-4 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ink"
                >
                  Book Now
                </button>
                <a
                  href={CONTACT.phones[0].href}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3 text-sm text-cream/85"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  Call {CONTACT.phones[0].label}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
