"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Compass,
  GitMerge,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/site";

const ICONS = [Compass, ShieldCheck, Wrench, GitMerge, Building2];

export default function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="py-20 sm:py-24 bg-[#102A43] text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-engineering-grid-dark opacity-70 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#C83232]">
              Why Choose Us
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight leading-[1.08]">
              Built on Engineering Discipline &amp; Site Reliability
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5 text-sm sm:text-base text-white/75 leading-relaxed"
          >
            Structural steel projects demand consistency from shop drawings to
            final bolt torque. Every phase of our workflow is structured around
            precision, safety, and accountable execution.
          </motion.p>
        </div>

        {/* 5 Pillars Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const spanClass =
              idx < 3
                ? "lg:col-span-2"
                : idx === 3
                  ? "lg:col-span-3"
                  : "md:col-span-2 lg:col-span-3";

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`${spanClass} rounded-xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/15 p-6 sm:p-7 transition-colors duration-200 flex flex-col`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#315B7D]/40 border border-white/15 flex items-center justify-center text-white">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono-tech text-xs font-semibold text-[#C83232] bg-white/10 px-2.5 py-1 rounded">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-white/75 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
