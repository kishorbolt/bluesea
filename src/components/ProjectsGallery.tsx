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
  Layers,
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
import ProjectCard from "@/components/ProjectCard";
import ProjectImage from "@/components/ProjectImage";

type CategoryFilter = "All" | ProjectCategory;

const PAGE_SIZE = 12;

export default function ProjectsGallery() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showAll, setShowAll] = useState(false);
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

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = showAll ? 0 : (safePage - 1) * PAGE_SIZE;
  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(startIndex, startIndex + PAGE_SIZE);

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
                  setCurrentPage(1);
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
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2.5"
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
                    setCurrentPage(1);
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

          {filteredProjects.length > PAGE_SIZE && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="self-start sm:self-auto inline-flex items-center gap-2 rounded-md border border-[#102A43]/20 hover:border-[#102A43] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#102A43] transition-colors cursor-pointer shrink-0"
            >
              {showAll
                ? "Paginate (12 per page)"
                : `View All ${filteredProjects.length} Projects`}
            </button>
          )}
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
                setCurrentPage(1);
              }}
              className="mt-4 inline-flex items-center rounded-md bg-[#102A43] hover:bg-[#315B7D] text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors cursor-pointer"
            >
              Show All {PROJECTS.length} Projects
            </button>
          </div>
        ) : (
          <>
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {visibleProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={() => setActiveIndex(startIndex + idx)}
                />
              ))}
            </div>

            {/* Pagination Bar */}
            {!showAll && totalPages > 1 && (
              <nav
                aria-label="Projects pagination"
                className="mt-12 pt-8 border-t border-[#102A43]/10 flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                <p className="text-xs sm:text-sm font-mono-tech text-[#102A43]/70">
                  Showing {startIndex + 1}–
                  {Math.min(startIndex + PAGE_SIZE, filteredProjects.length)} of{" "}
                  {filteredProjects.length} projects
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 rounded-md border border-[#102A43]/15 px-3 py-2 text-xs font-semibold text-[#102A43] hover:bg-[#F3F6F8] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Prev</span>
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNum) => {
                      const active = pageNum === safePage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          aria-current={active ? "page" : undefined}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-9 h-9 rounded-md text-xs font-mono-tech font-semibold transition-colors cursor-pointer ${
                            active
                              ? "bg-[#102A43] text-white"
                              : "bg-[#F3F6F8] text-[#102A43] hover:bg-[#102A43]/10"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    }
                  )}

                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-[#102A43]/15 px-3 py-2 text-xs font-semibold text-[#102A43] hover:bg-[#F3F6F8] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </nav>
            )}
          </>
        )}
      </div>

      {/* Project Details Popup Modal */}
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
            className="fixed inset-0 z-[100] bg-[#0B1F33]/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto w-full max-w-5xl rounded-2xl bg-[#102A43] border border-white/15 shadow-2xl overflow-y-auto flex flex-col max-h-[92vh]"
            >
              {/* Top Popup Header */}
              <div className="px-4 sm:px-6 py-4 border-b border-white/15 flex items-center justify-between gap-4 text-white">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono-tech text-xs font-semibold bg-[#C83232] text-white px-2.5 py-1 rounded shrink-0">
                    {activeIndex + 1} / {filteredProjects.length}
                  </span>
                  {activeProject.sno && (
                    <span className="hidden sm:inline-block font-mono-tech text-xs text-white/75 bg-white/10 px-2.5 py-1 rounded shrink-0">
                      S.No {activeProject.sno}
                    </span>
                  )}
                  <h3 className="font-display text-lg sm:text-2xl font-bold tracking-tight truncate">
                    {activeProject.projectName}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close project details"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C83232] text-white border border-white/20 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Large Project Image Stage */}
              <div className="relative flex-1 min-h-[260px] sm:min-h-[380px] bg-black/50 flex items-center justify-center">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous project"
                  className="hidden sm:flex absolute left-3 z-20 w-10 h-10 rounded-full bg-[#102A43]/85 hover:bg-[#C83232] text-white border border-white/25 items-center justify-center transition-colors shadow-lg cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>

                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0.4, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.22 }}
                  className="relative w-full h-[32vh] sm:h-[50vh]"
                >
                  <ProjectImage
                    src={activeProject.src}
                    alt={activeProject.alt}
                    fallbackLabel={activeProject.projectName}
                    fill
                    priority
                    quality={90}
                    sizes="92vw"
                    className="object-contain"
                  />
                </motion.div>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next project"
                  className="hidden sm:flex absolute right-3 z-20 w-10 h-10 rounded-full bg-[#102A43]/85 hover:bg-[#C83232] text-white border border-white/25 items-center justify-center transition-colors shadow-lg cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Structured 4 Mandatory Project Details Panel */}
              <div className="bg-white text-[#102A43] p-4 sm:p-6 border-t border-[#102A43]/10">
                <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  <div className="rounded-lg bg-[#F3F6F8] border border-[#102A43]/10 p-3.5">
                    <dt className="flex items-center gap-1.5 text-[11px] font-mono-tech font-semibold uppercase tracking-wider text-[#315B7D]">
                      <Layers className="w-3.5 h-3.5 text-[#C83232]" aria-hidden="true" />
                      <span>Project Name</span>
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-[#102A43] leading-snug">
                      {activeProject.projectName}
                    </dd>
                  </div>

                  <div className="rounded-lg bg-[#F3F6F8] border border-[#102A43]/10 p-3.5">
                    <dt className="flex items-center gap-1.5 text-[11px] font-mono-tech font-semibold uppercase tracking-wider text-[#315B7D]">
                      <Building2 className="w-3.5 h-3.5 text-[#315B7D]" aria-hidden="true" />
                      <span>Client Name</span>
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#102A43] leading-snug">
                      {activeProject.clientName.trim() || "Not specified"}
                    </dd>
                  </div>

                  <div className="rounded-lg bg-[#F3F6F8] border border-[#102A43]/10 p-3.5">
                    <dt className="flex items-center gap-1.5 text-[11px] font-mono-tech font-semibold uppercase tracking-wider text-[#315B7D]">
                      <Scale className="w-3.5 h-3.5 text-[#C83232]" aria-hidden="true" />
                      <span>Quantity</span>
                    </dt>
                    <dd className="mt-1 font-mono-tech text-sm font-bold text-[#102A43]">
                      {activeProject.qty.trim() || "Not specified"}
                    </dd>
                  </div>

                  <div className="rounded-lg bg-[#F3F6F8] border border-[#102A43]/10 p-3.5">
                    <dt className="flex items-center gap-1.5 text-[11px] font-mono-tech font-semibold uppercase tracking-wider text-[#315B7D]">
                      <Clock className="w-3.5 h-3.5 text-[#315B7D]" aria-hidden="true" />
                      <span>Duration</span>
                    </dt>
                    <dd className="mt-1 font-mono-tech text-sm font-bold text-[#102A43]">
                      {activeProject.duration.trim() || "Not specified"}
                    </dd>
                  </div>
                </dl>

                {/* Popup Footer Actions */}
                <div className="mt-4 pt-4 border-t border-[#102A43]/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex sm:hidden items-center gap-2">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous project"
                      className="inline-flex items-center gap-1 px-3 py-2 rounded bg-[#F3F6F8] border border-[#102A43]/15 text-xs font-semibold text-[#102A43]"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next project"
                      className="inline-flex items-center gap-1 px-3 py-2 rounded bg-[#F3F6F8] border border-[#102A43]/15 text-xs font-semibold text-[#102A43]"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 ml-auto">
                    <Link
                      href={`/projects/${activeProject.slug}`}
                      onClick={closeLightbox}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#102A43]/20 hover:border-[#102A43] text-[#102A43] text-xs sm:text-sm font-semibold px-4 py-2.5 transition-colors"
                    >
                      <span>Open Project Page</span>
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
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
