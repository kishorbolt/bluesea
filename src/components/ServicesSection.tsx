"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { buildWhatsAppUrl, SERVICES } from "@/data/site";
import ProjectImage from "@/components/ProjectImage";

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-24 bg-[#F3F6F8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#C83232]">
            Our Services
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-[#102A43] leading-[1.08]">
            Comprehensive Heavy Steel Fabrication &amp; Erection
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#102A43]/75 leading-relaxed">
            Focused structural steel capabilities engineered for industrial
            reliability, dimensional accuracy, and clean execution from workshop
            to site completion.
          </p>
        </motion.div>

        {/* Balanced 6-column grid: top 2 featured cards (3 cols each), bottom 3 cards (2 cols each) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {SERVICES.map((service, index) => {
            const isTopRow = index < 2;
            const colSpanClass = isTopRow
              ? "lg:col-span-3"
              : index === 4
                ? "md:col-span-2 lg:col-span-2"
                : "lg:col-span-2";

            const whatsappHref = buildWhatsAppUrl(
              `Hello INDHU ENTERPRISES • Rajakal, I would like to enquire about ${service.title}.`
            );

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className={`${colSpanClass} group bg-white rounded-xl overflow-hidden border border-[#102A43]/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#102A43]">
                  <ProjectImage
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    loading="lazy"
                    quality={75}
                    sizes={
                      isTopRow
                        ? "(max-width: 1024px) 94vw, 46vw"
                        : "(max-width: 1024px) 94vw, 31vw"
                    }
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/70 via-[#102A43]/15 to-transparent" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm text-[#102A43] px-3 py-1 rounded text-xs font-mono-tech font-semibold shadow-sm">
                    <span className="text-[#C83232]">{service.number}</span>
                    <span>SERVICE</span>
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#102A43] group-hover:text-[#315B7D] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#102A43]/75 leading-relaxed">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#102A43]/10 pt-4">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#102A43]/85 font-medium"
                      >
                        <Check
                          className="w-4 h-4 text-[#C83232] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#315B7D] hover:text-[#C83232] transition-colors"
                    >
                      <span>Enquire About This Service</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
