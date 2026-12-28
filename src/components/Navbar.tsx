"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import {
  buildWhatsAppUrl,
  COMPANY_INFO,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/data/site";
import { LOGO_ASSET_META } from "@/data/imageMeta";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const quoteHref = buildWhatsAppUrl(
    "Hello INDHU ENTERPRISES • Rajakal, I would like to request a quote for structural steel fabrication / erection works."
  );

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top engineering utility strip */}
      <div className="bg-[#102A43] text-white/90 text-xs border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#C83232] shrink-0" aria-hidden="true" />
            <span className="truncate font-medium tracking-wide">
              {COMPANY_INFO.address}
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-1.5 font-medium hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C83232]" aria-hidden="true" />
              <span>{PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div
        className={`bg-white/95 backdrop-blur-md border-b transition-shadow duration-300 ${
          scrolled
            ? "border-[#102A43]/15 shadow-[0_8px_30px_rgba(16,42,67,0.08)]"
            : "border-[#102A43]/10"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link
            href="/#home"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315B7D] rounded"
            aria-label="INDHU ENTERPRISES • Rajakal Home"
          >
            <Image
              src={COMPANY_INFO.logoSrc}
              alt={COMPANY_INFO.logoAlt}
              width={225}
              height={75}
              sizes="(max-width: 640px) 168px, 225px"
              quality={90}
              placeholder="blur"
              blurDataURL={LOGO_ASSET_META.blurDataURL}
              priority
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-sm font-semibold tracking-wide text-[#102A43] hover:text-[#315B7D] transition-colors py-2 group"
              >
                {item.label}
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C83232] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-md bg-[#C83232] hover:bg-[#A82525] text-white text-sm font-semibold px-5 py-2.5 shadow-sm transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#102A43]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Get a Quote</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#102A43]/20 text-[#102A43] hover:bg-[#F3F6F8] transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="lg:hidden overflow-hidden border-t border-[#102A43]/10 bg-white"
            >
              <nav
                aria-label="Mobile navigation"
                className="px-4 py-5 flex flex-col gap-1"
              >
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-3 rounded-md text-base font-semibold text-[#102A43] hover:bg-[#F3F6F8] hover:text-[#315B7D] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="mt-4 pt-4 border-t border-[#102A43]/10 flex flex-col gap-2.5">
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[#102A43]/20 bg-[#F3F6F8] text-[#102A43] text-sm font-semibold px-4 py-3"
                  >
                    <Phone className="w-4 h-4 text-[#315B7D]" aria-hidden="true" />
                    <span>Call {PHONE_DISPLAY}</span>
                  </a>
                  <a
                    href={quoteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#C83232] hover:bg-[#A82525] text-white text-sm font-semibold px-4 py-3"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Get a Quote on WhatsApp</span>
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
