"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  MessageCircle,
  X,
} from "lucide-react";
import { buildWhatsAppUrl, PROJECTS, type ProjectItem } from "@/data/site";

export default function ProjectsGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const activeProject: ProjectItem | null =
    activeIndex !== null ? PROJECTS[activeIndex] : null;

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + PROJECTS.length) % PROJECTS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % PROJECTS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
    touchStartY.current = e.changedTouches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
    const diffX = endX - touchStartX.current;
    const diffY = endY - touchStartY.current;

    // Trigger swipe only when horizontal gesture clearly dominates vertical scroll
    if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY) * 1.2) {
      if (diffX > 0) {
        showPrev();
      } else {
        showNext();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <section id="projects" className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#C83232]">
              Our Projects
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-[#102A43] leading-[1.08]">
              Structural Steel Portfolio
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#102A43]/75 leading-relaxed">
              Explore 12 documented fabrication and site erection works spanning
              wide-span industrial sheds, heavy plate girders, CNC fabrication,
              multi-storey steel skeletons, and crane-erected frameworks.
            </p>
          </motion.div>

          <div className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 rounded-md bg-[#F3F6F8] border border-[#102A43]/10 text-xs font-mono-tech font-semibold text-[#102A43]">
            <span className="w-2 h-2 rounded-full bg-[#C83232]" />
            <span>12 PROJECT PHOTOGRAPHS • CLICK TO EXPAND</span>
          </div>
        </div>

        {/* 12-Project Responsive Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
              className="group rounded-xl overflow-hidden bg-white border border-[#102A43]/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Expand ${project.title}: ${project.category}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#102A43] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C83232]"
              >
                <Image
                  src={project.src}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/75 via-[#102A43]/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Top Badge */}
                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded bg-white/95 backdrop-blur-sm px-2.5 py-1 text-xs font-mono-tech font-semibold text-[#102A43] shadow-sm">
                  <span className="text-[#C83232]">#{project.code}</span>
                  <span>{project.title.toUpperCase()}</span>
                </div>

                {/* Hover Expand Indicator */}
                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#102A43]/80 text-white border border-white/25 flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-[#C83232] transition-all duration-200">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </div>

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-3.5 left-4 right-4">
                  <span className="inline-block text-[11px] font-mono-tech uppercase tracking-wider text-white/80">
                    {project.category}
                  </span>
                </div>
              </button>

              <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold uppercase tracking-tight text-[#102A43]">
                      {project.title}
                    </h3>
                    <span className="text-xs font-semibold text-[#315B7D]">
                      {project.category}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#102A43]/75 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#102A43]/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className="text-xs font-semibold uppercase tracking-wider text-[#315B7D] hover:text-[#C83232] transition-colors"
                  >
                    View Full Photo &rarr;
                  </button>
                  <span className="font-mono-tech text-[11px] text-[#102A43]/50">
                    {project.code} / 12
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeProject && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.title} — ${activeProject.category}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-[100] bg-[#0B1F33]/95 backdrop-blur-md flex flex-col justify-between p-3 sm:p-6"
          >
            {/* Top Lightbox Header */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto w-full max-w-6xl flex items-center justify-between gap-4 text-white py-2"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono-tech text-xs font-semibold bg-[#C83232] text-white px-2.5 py-1 rounded shrink-0">
                  {activeProject.code} / {PROJECTS.length}
                </span>
                <div className="truncate">
                  <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight truncate">
                    {activeProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 truncate">
                    {activeProject.category}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close project lightbox"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C83232] text-white border border-white/20 flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Center Image Stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto w-full max-w-6xl flex-1 my-2 flex items-center justify-center min-h-0"
            >
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous project image"
                className="hidden sm:flex absolute left-2 lg:-left-4 z-20 w-11 h-11 rounded-full bg-[#102A43]/85 hover:bg-[#C83232] text-white border border-white/25 items-center justify-center transition-colors shadow-lg"
              >
                <ChevronLeft className="w-6 h-6" aria-hidden="true" />
              </button>

              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0.4, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.22 }}
                className="relative w-full h-full max-h-[70vh] min-h-[280px] sm:min-h-[420px] rounded-xl overflow-hidden bg-black/40 border border-white/15"
              >
                <Image
                  src={activeProject.src}
                  alt={activeProject.alt}
                  fill
                  sizes="95vw"
                  priority
                  className="object-contain"
                />
              </motion.div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next project image"
                className="hidden sm:flex absolute right-2 lg:-right-4 z-20 w-11 h-11 rounded-full bg-[#102A43]/85 hover:bg-[#C83232] text-white border border-white/25 items-center justify-center transition-colors shadow-lg"
              >
                <ChevronRight className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            {/* Bottom Controls & Description */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto w-full max-w-6xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-white/15 text-white"
            >
              <p className="text-xs sm:text-sm text-white/85 max-w-2xl">
                {activeProject.description}
              </p>

              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                {/* Mobile prev/next buttons */}
                <div className="flex sm:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous project"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded bg-white/10 border border-white/20 text-xs font-semibold"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next project"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded bg-white/10 border border-white/20 text-xs font-semibold"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hello INDHU ENTERPRISES • Rajakal, I am interested in structural steel works similar to ${activeProject.title} (${activeProject.category}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#C83232] hover:bg-[#A82525] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
