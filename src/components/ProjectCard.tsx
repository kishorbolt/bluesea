import { Building2, Clock, Expand, MapPin, Scale } from "lucide-react";
import type { ProjectItem } from "@/data/site";
import ProjectImage from "@/components/ProjectImage";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: () => void;
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const clientDisplay = project.clientName.trim() || "Not specified";
  const quantityDisplay = project.qty.trim() || "Not specified";
  const durationDisplay = project.duration.trim() || "Not specified";

  return (
    <article className="group rounded-xl overflow-hidden bg-white border border-[#102A43]/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
      <button
        type="button"
        onClick={onSelect}
        aria-label={`View details for ${project.projectName}`}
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
        <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/70 via-[#102A43]/10 to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

        {/* Top Index Badge */}
        <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded bg-white/95 backdrop-blur-sm px-2.5 py-1 text-xs font-mono-tech font-semibold text-[#102A43] shadow-sm">
          <span className="text-[#C83232]">#{project.code}</span>
          {project.sno && <span>S.NO {project.sno}</span>}
        </div>

        {/* Hover Expand Indicator */}
        <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#102A43]/80 text-white border border-white/25 flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-[#C83232] transition-all duration-200">
          <Expand className="w-4 h-4" aria-hidden="true" />
        </div>
      </button>

      <div className="p-5 flex-1 flex flex-col justify-between bg-white">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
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

          <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[#102A43]/50">
            Project Name
          </p>
          <h3 className="mt-0.5 font-display text-xl font-bold tracking-tight text-[#102A43] group-hover:text-[#315B7D] transition-colors leading-snug">
            <button
              type="button"
              onClick={onSelect}
              className="text-left hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315B7D] rounded cursor-pointer"
            >
              {project.projectName}
            </button>
          </h3>

          <dl className="mt-4 pt-3.5 border-t border-[#102A43]/10 space-y-2.5 text-xs sm:text-sm">
            <div className="flex items-start gap-2.5">
              <Building2
                className="w-4 h-4 text-[#315B7D] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#102A43]/55">
                  Client Name
                </dt>
                <dd className="text-[#102A43] font-medium leading-snug">
                  {clientDisplay}
                </dd>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="flex items-start gap-2 rounded-md bg-[#F3F6F8] px-3 py-2">
                <Scale
                  className="w-3.5 h-3.5 text-[#C83232] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#102A43]/55">
                    Quantity
                  </dt>
                  <dd className="font-mono-tech text-xs font-semibold text-[#102A43] break-words">
                    {quantityDisplay}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-md bg-[#F3F6F8] px-3 py-2">
                <Clock
                  className="w-3.5 h-3.5 text-[#315B7D] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#102A43]/55">
                    Duration
                  </dt>
                  <dd className="font-mono-tech text-xs font-semibold text-[#102A43] break-words">
                    {durationDisplay}
                  </dd>
                </div>
              </div>
            </div>
          </dl>
        </div>

        <div className="mt-4 pt-3 border-t border-[#102A43]/10 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onSelect}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#315B7D] hover:text-[#C83232] transition-colors cursor-pointer"
          >
            <span>View Details</span>
            <Expand className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <span className="font-mono-tech text-[11px] text-[#102A43]/50">
            #{project.code}
          </span>
        </div>
      </div>
    </article>
  );
}
