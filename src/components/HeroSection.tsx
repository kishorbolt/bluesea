"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, COMPANY_INFO } from "@/data/site";
import ProjectImage from "@/components/ProjectImage";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  const quoteHref = buildWhatsAppUrl(
    "Hello INDHU ENTERPRISES • Rajakal, I would like to discuss a structural steel project and request a quote."
  );

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden bg-[#102A43] text-white"
    >
      {/* Background project photography with parallax & architectural scrim */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-8 -bottom-8 pointer-events-none"
      >
        <ProjectImage
          src="/projects/project-20.webp"
          alt="Wide-span heavy structural steel warehouse framework built by INDHU ENTERPRISES • Rajakal"
          fill
          priority
          quality={80}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(16,42,67,0.94) 0%, rgba(16,42,67,0.84) 48%, rgba(16,42,67,0.52) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-engineering-grid-dark opacity-50" />
      </motion.div>

      {/* Main Hero Container */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-[0.16em] uppercase text-white/95 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#C83232]" />
              <span>{COMPANY_INFO.name}, Tamil Nadu</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: "easeOut" }}
              className="font-display text-4xl sm:text-5xl lg:text-[64px] font-extrabold tracking-tight leading-[1.03] uppercase text-white"
            >
              ENGINEERING STRENGTH.{" "}
              <span className="text-[#F3F6F8] block sm:inline">
                BUILDING THE FUTURE.
              </span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
              className="h-1 w-24 bg-[#C83232] origin-left my-6"
            />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: "easeOut" }}
              className="text-base sm:text-lg lg:text-xl text-white/90 max-w-2xl leading-relaxed font-normal"
            >
              Delivering Heavy Structural Steel Fabrication &amp; Erection Works
              with a commitment to quality and precision.
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: "easeOut" }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-white text-[#102A43] hover:bg-[#F3F6F8] font-semibold text-sm sm:text-base px-6 py-3.5 shadow-lg transition-colors duration-200"
              >
                <span>Explore Our Projects</span>
                <ArrowRight className="w-4 h-4 text-[#C83232]" aria-hidden="true" />
              </a>

              <a
                href={quoteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#C83232] hover:bg-[#A82525] text-white font-semibold text-sm sm:text-base px-6 py-3.5 shadow-lg transition-colors duration-200"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Get a Quote</span>
              </a>
            </motion.div>
          </div>

          {/* Right Architectural Showcase Cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
            className="lg:col-span-5 hidden md:block"
          >
            <div className="relative rounded-xl bg-white/10 backdrop-blur-md border border-white/20 p-3 shadow-2xl">
              <div className="relative aspect-[16/10] rounded-lg overflow-hidden">
                <ProjectImage
                  src="/projects/project-07.webp"
                  alt="Long-span tapered steel rafters bolted over wide industrial hall"
                  fill
                  loading="eager"
                  quality={75}
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <span className="font-mono-tech text-[11px] uppercase tracking-widest text-white/80 block">
                      Industrial Engineering
                    </span>
                    <span className="text-sm font-semibold text-white">
                      Wide-Span Steel Portal Framing
                    </span>
                  </div>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-white bg-[#C83232] hover:bg-[#A82525] px-3 py-1.5 rounded transition-colors shrink-0"
                  >
                    <span>43 Projects</span>
                    <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-white/15">
                  <ProjectImage
                    src="/projects/project-01.webp"
                    alt="Heavy structural steel fabrication bay with overhead crane girder"
                    fill
                    loading="eager"
                    quality={75}
                    sizes="(max-width: 1024px) 45vw, 20vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-[#102A43]/80 px-2.5 py-1.5 text-[11px] font-medium text-white">
                    Precision Fabrication
                  </div>
                </div>
                <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-white/15">
                  <ProjectImage
                    src="/projects/project-32.webp"
                    alt="Heavy multi-storey structural steel framework during site erection"
                    fill
                    loading="eager"
                    quality={75}
                    sizes="(max-width: 1024px) 45vw, 20vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-[#102A43]/80 px-2.5 py-1.5 text-[11px] font-medium text-white">
                    Heavy Steel Erection
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Engineering Scope Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#0B1F33]/85 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
          {[
            { code: "01", label: "Heavy Structural Fabrication" },
            { code: "02", label: "Multi-Tier Steel Erection" },
            { code: "03", label: "Industrial Steel Structures" },
            { code: "04", label: "Framework & Roofing Works" },
          ].map((item) => (
            <div key={item.code} className="flex items-center gap-3">
              <span className="font-mono-tech text-xs font-semibold text-[#C83232] bg-white/10 px-2 py-1 rounded">
                {item.code}
              </span>
              <span className="font-medium text-white/90">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
