"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Compass, Layers } from "lucide-react";
import { COMPANY_INFO } from "@/data/site";
import ProjectImage from "@/components/ProjectImage";

const CORE_CAPABILITIES = [
  "Heavy structural steel plate cutting, welding & shop assembly",
  "Coordinated crane rigging and site erection for multi-bay structures",
  "Industrial sheds, steel frameworks, utility enclosures & roofing systems",
  "Focused engineering discipline from Rajakal, Tamil Nadu",
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-white bg-engineering-grid">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Architectural Visual Composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-xl overflow-hidden shadow-xl border border-[#102A43]/10 bg-[#102A43]">
              <div className="relative aspect-[4/3]">
                <ProjectImage
                  src="/projects/project-05.webp"
                  alt="Multi-tier structural steel industrial framework erected by INDHU ENTERPRISES • Rajakal"
                  fill
                  loading="lazy"
                  quality={75}
                  sizes="(max-width: 1024px) 94vw, 46vw"
                  className="object-cover"
                />
              </div>
              <div className="bg-[#102A43] text-white px-6 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-widest text-white/70">
                    Core Discipline
                  </p>
                  <p className="text-sm sm:text-base font-semibold">
                    {COMPANY_INFO.specialty}
                  </p>
                </div>
                <Layers className="w-6 h-6 text-[#C83232] shrink-0" aria-hidden="true" />
              </div>
            </div>

            {/* Secondary inset fabrication photo */}
            <div className="hidden sm:block absolute -bottom-8 -right-4 w-56 rounded-lg overflow-hidden shadow-2xl border-4 border-white bg-white">
              <div className="relative aspect-[4/3]">
                <ProjectImage
                  src="/projects/project-34.webp"
                  alt="Crane hoisting structural steel truss assembly at INDHU ENTERPRISES • Rajakal site"
                  fill
                  loading="lazy"
                  quality={75}
                  sizes="240px"
                  className="object-cover"
                />
              </div>
              <div className="px-3 py-2 bg-[#F3F6F8] text-[11px] font-semibold text-[#102A43] flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#315B7D]" aria-hidden="true" />
                <span>Shop Fabrication Precision</span>
              </div>
            </div>
          </motion.div>

          {/* Corporate Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#C83232]">
              About Us
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-[#102A43] leading-[1.08]">
              Building Strength Through Engineering
            </h2>

            <div className="mt-5 h-1 w-16 bg-[#315B7D]" />

            <p className="mt-6 text-base sm:text-lg text-[#102A43]/85 leading-relaxed">
              <strong className="font-semibold text-[#102A43]">
                {COMPANY_INFO.name}
              </strong>{" "}
              is a structural engineering and industrial steel contracting firm
              based in Kallari Mount, Rajakal, Tamil Nadu, India, specializing in{" "}
              <strong className="font-semibold text-[#102A43]">
                Heavy Structural Steel Fabrication &amp; Erection Works
              </strong>
              .
            </p>

            <p className="mt-4 text-base text-[#102A43]/75 leading-relaxed">
              We partner with industrial developers, facility owners, and civil
              contractors to fabricate and erect durable steel frameworks—combining
              controlled shop fabrication with disciplined on-site crane erection,
              alignment, and structural finishing.
            </p>

            <ul className="mt-7 space-y-3">
              {CORE_CAPABILITIES.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#102A43]/90"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#315B7D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-[#102A43]/10 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-md bg-[#102A43] hover:bg-[#315B7D] text-white text-sm font-semibold px-6 py-3 transition-colors duration-200"
              >
                Explore Our Services
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-md border border-[#102A43]/20 hover:border-[#102A43] text-[#102A43] text-sm font-semibold px-6 py-3 transition-colors duration-200"
              >
                Contact Our Team
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
