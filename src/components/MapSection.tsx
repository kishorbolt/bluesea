"use client";

import { motion } from "framer-motion";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import {
  COMPANY_INFO,
  GOOGLE_BUSINESS_URL,
  GOOGLE_MAPS_EMBED_URL,
} from "@/data/site";

export default function MapSection() {
  return (
    <section id="location" className="bg-white border-t border-[#102A43]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
        >
          <div>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#C83232]">
              Google Maps Location
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#102A43]">
              Visit {COMPANY_INFO.name}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#102A43]/75 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C83232] shrink-0" aria-hidden="true" />
              <span>
                {COMPANY_INFO.name}, {COMPANY_INFO.addressPlain}
              </span>
            </p>
          </div>

          <a
            href={GOOGLE_BUSINESS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#102A43] hover:bg-[#315B7D] text-white text-sm font-semibold px-6 py-3.5 shadow-sm transition-colors duration-200 self-start md:self-auto"
          >
            <Navigation className="w-4 h-4 text-[#C83232]" aria-hidden="true" />
            <span>Get Directions</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      {/* Full-width interactive Google Map */}
      <div className="w-full h-[380px] sm:h-[440px] bg-[#F3F6F8] border-t border-[#102A43]/10">
        <iframe
          title="INDHU ENTERPRISES • Rajakal — Kallari Mount, Rajakal, Tamil Nadu 635808, India"
          src={GOOGLE_MAPS_EMBED_URL}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0"
          allowFullScreen
        />
      </div>
    </section>
  );
}
