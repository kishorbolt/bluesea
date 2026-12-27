"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Expand,
  MapPin,
  MessageCircle,
  Scale,
  Search,
  X,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/site";
import ProjectImage from "@/components/ProjectImage";

type CategoryFilter = "All" | ProjectCategory;

export default function ProjectsGallery() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      All: PROJECTS.length,
      "Industrial & Factory": 0,
      "Institutional & Education": 0,
      "Commercial & Infrastructure": 0,
      "Healthcare & Civic": 0,
    };
    for (const p of PROJECTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (selectedCategory !== "All" && p.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        p.projectName.toLowerCase().includes(q) ||
        p.clientName.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.qty.toLowerCase().includes(q) ||
        p.duration.toLowerCase().includes(q) ||
        p.sno.toLowerCase().includes(q) ||
        p.code.includes(q)
      );
    });
  }, [searchQuery, selectedCategory]);

  const activeProject: ProjectItem | null =
    activeIndex !== null ? (filteredProjects[activeIndex] ?? null) : null;

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null || filteredProjects.length === 0
        ? null
        : (prev - 1 + filteredProjects.length) % filteredProjects.length
    );
  }, [filteredProjects.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null || filteredProjects.length === 0
        ? null
        : (prev + 1) % filteredProjects.length
    );
  }, [filteredProjects.length]);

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

  const filterTabs: CategoryFilter[] = ["All", ...PROJECT_CATEGORIES];

  return (
    <section id="projects" className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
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
              Completed Structural Steel Portfolio
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#102A43]/75 leading-relaxed">
              Verified structural steel fabrication and erection works delivered
              across industrial plants, institutions, hospitals, commercial hubs,
              and infrastructure facilities.
            </p>
          </motion.div>

          {/* Search & Project Counter */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-72">
              <Search
                className="w-4 h-4 text-[#102A43]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveIndex(null);
                }}
                placeholder="Search project, client, location..."
                aria-label="Filter projects by name, client, or location"
                className="w-full rounded-md border border-[#102A43]/15 bg-[#F3F6F8] focus:bg-white pl-10 pr-4 py-2.5 text-sm text-[#102A43] placeholder:text-[#102A43]/45 focus:outline-none focus:ring-2 focus:ring-[#315B7D]/25 focus:border-[#315B7D] transition-colors"
              />
            </div>

            <div className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#F3F6F8] border border-[#102A43]/10 text-xs font-mono-tech font-semibold text-[#102A43] shrink-0">
              <span className="w-2 h-2 rounded-full bg-[#C83232]" />
              <span>
                {filteredProjects.length} / {PROJECTS.length} PROJECTS
              </span>
            </div>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap items-center gap-2.5"
        >
          {filterTabs.map((tab) => {
            const isActive = selectedCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(tab);
                  setActiveIndex(null);
                }}
                className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#102A43] text-white shadow-sm"
                    : "bg-[#F3F6F8] text-[#102A43] hover:bg-[#102A43]/10 border border-[#102A43]/10"
                }`}
              >
                <span>{tab === "All" ? "All Projects" : tab}</span>
                <span
                  className={`font-mono-tech text-[11px] px-1.5 py-0.5 rounded ${
                    isActive
                      ? "bg-[#C83232] text-white"
                      : "bg-white text-[#102A43]/75"
                  }`}
                >
                  {categoryCounts[tab]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-12 rounded-xl border border-[#102A43]/10 bg-[#F3F6F8] p-10 text-center">
            <p className="text-base font-semibold text-[#102A43]">
              No matching projects found.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 inline-flex items-center rounded-md bg-[#102A43] hover:bg-[#315B7D] text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors cursor-pointer"
            >
              Show All {PROJECTS.length} Projects
            </button>
          </div>
        ) : (
          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProjects.map((project, index) => (
              <article
                key={project.id}
                className="group rounded-xl overflow-hidden bg-white border border-[#102A43]/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Preview ${project.projectName}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#102A43] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C83232] cursor-pointer"
                >
                  <ProjectImage
                    src={project.src}
                    alt={project.alt}
                    fallbackLabel={project.projectName}
                    fill
                    loading="lazy"
                    quality={78}
                    sizes="(max-width: 640px) 94vw, (max-width: 1024px) 47vw, 31vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/80 via-[#102A43]/15 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Top Index Badge */}
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded bg-white/95 backdrop-blur-sm px-2.5 py-1 text-xs font-mono-tech font-semibold text-[#102A43] shadow-sm">
                    <span className="text-[#C83232]">#{project.code}</span>
                    {project.sno && <span>S.NO {project.sno}</span>}
                  </div>

                  {/* Hover Expand Indicator */}
                  <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#102A43]/80 text-white border border-white/25 flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-[#C83232] transition-all duration-200">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </div>

                  {/* Bottom Tonnage / Duration Pill when present */}
                  {(project.qty || project.duration) && (
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex flex-wrap items-center gap-2">
                      {project.qty && (
                        <span className="inline-flex items-center gap-1 rounded bg-[#102A43]/85 backdrop-blur-sm border border-white/15 px-2.5 py-1 text-[11px] font-mono-tech font-medium text-white">
                          <Scale className="w-3 h-3 text-[#C83232]" aria-hidden="true" />
                          <span>{project.qty}</span>
                        </span>
                      )}
                      {project.duration && (
                        <span className="inline-flex items-center gap-1 rounded bg-[#102A43]/85 backdrop-blur-sm border border-white/15 px-2.5 py-1 text-[11px] font-mono-tech font-medium text-white">
                          <Clock className="w-3 h-3 text-white/75" aria-hidden="true" />
                          <span>{project.duration}</span>
                        </span>
                      )}
                    </div>
                  )}
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="inline-block rounded bg-[#F3F6F8] border border-[#102A43]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#315B7D]">
                        {project.category}
                      </span>
                      {project.location && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#102A43]/65">
                          <MapPin className="w-3 h-3 text-[#C83232]" aria-hidden="true" />
                          <span>{project.location}</span>
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-xl font-bold tracking-tight text-[#102A43] group-hover:text-[#315B7D] transition-colors leading-snug">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315B7D] rounded"
                      >
                        {project.projectName}
                      </Link>
                    </h3>

                    {project.clientName && (
                      <p className="mt-2.5 text-xs sm:text-sm text-[#102A43]/75 flex items-start gap-2">
                        <Building2
                          className="w-4 h-4 text-[#315B7D] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{project.clientName}</span>
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#102A43]/10 flex items-center justify-between gap-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#315B7D] hover:text-[#C83232] transition-colors"
                    >
                      <span>View Project Details</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className="font-mono-tech text-[11px] font-medium text-[#102A43]/60 hover:text-[#102A43] transition-colors cursor-pointer"
                    >
                      Quick Preview
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Project Details & Image Preview Modal */}
      <AnimatePresence>
        {activeProject && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.projectName}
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
                  {activeIndex + 1} / {filteredProjects.length}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight truncate">
                    {activeProject.projectName}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 truncate">
                    {activeProject.category}
                    {activeProject.location ? ` • ${activeProject.location}` : ""}
                    {activeProject.clientName
                      ? ` • Client: ${activeProject.clientName}`
                      : ""}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close project preview"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C83232] text-white border border-white/20 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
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
                className="hidden sm:flex absolute left-2 lg:-left-4 z-20 w-11 h-11 rounded-full bg-[#102A43]/85 hover:bg-[#C83232] text-white border border-white/25 items-center justify-center transition-colors shadow-lg cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" aria-hidden="true" />
              </button>

              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0.4, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.22 }}
                className="relative w-full h-full max-h-[68vh] min-h-[260px] sm:min-h-[420px] rounded-xl overflow-hidden bg-black/40 border border-white/15"
              >
                <ProjectImage
                  src={activeProject.src}
                  alt={activeProject.alt}
                  fallbackLabel={activeProject.projectName}
                  fill
                  priority
                  quality={90}
                  sizes="95vw"
                  className="object-contain"
                />
              </motion.div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next project image"
                className="hidden sm:flex absolute right-2 lg:-right-4 z-20 w-11 h-11 rounded-full bg-[#102A43]/85 hover:bg-[#C83232] text-white border border-white/25 items-center justify-center transition-colors shadow-lg cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            {/* Bottom Project Specifications & Controls */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto w-full max-w-6xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-white/15 text-white"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-white/85">
                {activeProject.sno && (
                  <span className="inline-flex items-center gap-1.5 rounded bg-white/10 px-3 py-1.5 font-mono-tech">
                    S.No: {activeProject.sno}
                  </span>
                )}
                {activeProject.qty && (
                  <span className="inline-flex items-center gap-1.5 rounded bg-white/10 px-3 py-1.5 font-mono-tech">
                    <Scale className="w-3.5 h-3.5 text-[#C83232]" aria-hidden="true" />
                    Qty: {activeProject.qty}
                  </span>
                )}
                {activeProject.duration && (
                  <span className="inline-flex items-center gap-1.5 rounded bg-white/10 px-3 py-1.5 font-mono-tech">
                    <Clock className="w-3.5 h-3.5 text-white/75" aria-hidden="true" />
                    Duration: {activeProject.duration}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 shrink-0">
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

                <Link
                  href={`/projects/${activeProject.slug}`}
                  onClick={closeLightbox}
                  className="inline-flex items-center gap-2 rounded-md bg-white text-[#102A43] hover:bg-[#F3F6F8] text-xs sm:text-sm font-semibold px-4 py-2.5 transition-colors"
                >
                  <span>Full Details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <a
                  href={buildWhatsAppUrl(
                    `Hello INDHU ENTERPRISES • Rajakal, I am interested in structural steel works similar to ${activeProject.projectName}.`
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
