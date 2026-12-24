"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";
import ProjectImage from "@/components/ProjectImage";

export default function CtaSection() {
  const discussHref = buildWhatsAppUrl(
    "Hello INDHU ENTERPRISES • Rajakal, I have a structural steel fabrication or erection requirement and would like to discuss my project."
  );

  return (
    <section
      id="cta"
      className="relative py-20 sm:py-24 bg-[#102A43] text-white overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <ProjectImage
          src="/projects/project-31.webp"
          alt="Heavy structural steel framework and cantilevered roof bays"
          fill
          loading="lazy"
          quality={75}
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(110deg, rgba(16,42,67,0.95) 0%, rgba(49,91,125,0.84) 65%, rgba(16,42,67,0.92) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="rounded-2xl border border-white/20 bg-white/[0.06] backdrop-blur-md p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#C83232] bg-white px-3 py-1 rounded inline-block">
              Project Consultation
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white leading-[1.06]">
              Let&apos;s Build Something Strong Together.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed">
              Have a structural steel fabrication or erection requirement? Get in
              touch with our team.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={discussHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-md bg-[#C83232] hover:bg-[#A82525] text-white font-semibold text-base px-8 py-4 shadow-xl transition-colors duration-200"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
