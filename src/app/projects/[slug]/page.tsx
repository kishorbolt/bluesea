import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Clock,
  Hash,
  Layers,
  MapPin,
  MessageCircle,
  Scale,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectImage from "@/components/ProjectImage";
import { PROJECT_ASSET_META } from "@/data/imageMeta";
import {
  buildWhatsAppUrl,
  COMPANY_INFO,
  PROJECTS,
  type ProjectItem,
} from "@/data/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: `Project Not Found | ${COMPANY_INFO.name}`,
    };
  }

  const meta = PROJECT_ASSET_META[project.src];
  const parts: string[] = [project.category];
  if (project.location) parts.push(project.location);
  if (project.clientName) parts.push(`Client: ${project.clientName}`);
  if (project.qty) parts.push(`Quantity: ${project.qty}`);
  if (project.duration) parts.push(`Duration: ${project.duration}`);

  const description = `${project.projectName} — ${parts.join(" | ")} by ${COMPANY_INFO.name}.`;

  return {
    title: `${project.projectName} | ${COMPANY_INFO.name}`,
    description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.projectName} | ${COMPANY_INFO.name}`,
      description,
      url: `/projects/${project.slug}`,
      images: [
        {
          url: project.src,
          width: meta?.width ?? 1600,
          height: meta?.height ?? 1200,
          alt: project.alt,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project: ProjectItem = PROJECTS[index];
  const prevProject =
    PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];
  const relatedProjects = PROJECTS.filter(
    (p) => p.category === project.category && p.id !== project.id
  ).slice(0, 3);

  const assetMeta = PROJECT_ASSET_META[project.src];
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${COMPANY_INFO.name}, I would like to discuss a structural steel project similar to "${project.projectName}"${project.qty ? ` (${project.qty})` : ""}.`
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#102A43]">
      <Navbar />

      <main className="flex-1 bg-[#F3F6F8]">
        {/* Top Breadcrumb Bar */}
        <div className="bg-[#102A43] text-white border-b border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white/80 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#C83232]" aria-hidden="true" />
              <span>Back to All {PROJECTS.length} Projects</span>
            </Link>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <span className="font-mono-tech text-xs font-semibold bg-[#C83232] text-white px-2.5 py-1 rounded">
                #{project.code}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-white/95">
                <Layers className="w-3.5 h-3.5 text-[#C83232]" aria-hidden="true" />
                <span>{project.category}</span>
              </span>
              {project.location && (
                <span className="inline-flex items-center gap-1.5 rounded bg-white/10 border border-white/15 px-3 py-1 text-xs font-medium text-white/90">
                  <MapPin className="w-3.5 h-3.5 text-[#C83232]" aria-hidden="true" />
                  <span>{project.location}</span>
                </span>
              )}
            </div>

            <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.08]">
              {project.projectName}
            </h1>
          </div>
        </div>

        {/* Main Project Showcase */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Photograph Column */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#102A43]/10 shadow-md overflow-hidden">
              <div className="relative w-full aspect-[4/3] bg-[#0B1F33]">
                <ProjectImage
                  src={project.src}
                  alt={project.alt}
                  fallbackLabel={project.projectName}
                  fill
                  priority
                  quality={90}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-contain"
                />
              </div>
              {assetMeta && (
                <div className="px-5 py-3 bg-[#F3F6F8] border-t border-[#102A43]/10 flex items-center justify-between text-xs font-mono-tech text-[#102A43]/70">
                  <span>{COMPANY_INFO.name}</span>
                  <span>
                    Project {project.code} of {PROJECTS.length}
                  </span>
                </div>
              )}
            </div>

            {/* Specifications Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl border border-[#102A43]/10 shadow-md p-6 sm:p-8">
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#C83232]">
                  Project Specifications
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#102A43]">
                  Verified Execution Details
                </h2>

                <dl className="mt-6 divide-y divide-[#102A43]/10 text-sm">
                  <div className="py-3.5 flex items-start justify-between gap-4">
                    <dt className="text-[#102A43]/65 font-medium shrink-0">
                      Project Name
                    </dt>
                    <dd className="font-semibold text-[#102A43] text-right">
                      {project.projectName}
                    </dd>
                  </div>

                  <div className="py-3.5 flex items-start justify-between gap-4">
                    <dt className="text-[#102A43]/65 font-medium flex items-center gap-1.5 shrink-0">
                      <Layers className="w-4 h-4 text-[#315B7D]" aria-hidden="true" />
                      <span>Category</span>
                    </dt>
                    <dd className="font-semibold text-[#102A43] text-right">
                      {project.category}
                    </dd>
                  </div>

                  {project.sno && (
                    <div className="py-3.5 flex items-start justify-between gap-4">
                      <dt className="text-[#102A43]/65 font-medium flex items-center gap-1.5 shrink-0">
                        <Hash className="w-4 h-4 text-[#315B7D]" aria-hidden="true" />
                        <span>Serial No.</span>
                      </dt>
                      <dd className="font-mono-tech font-semibold text-[#102A43] text-right">
                        {project.sno}
                      </dd>
                    </div>
                  )}

                  {project.location && (
                    <div className="py-3.5 flex items-start justify-between gap-4">
                      <dt className="text-[#102A43]/65 font-medium flex items-center gap-1.5 shrink-0">
                        <MapPin className="w-4 h-4 text-[#315B7D]" aria-hidden="true" />
                        <span>Location</span>
                      </dt>
                      <dd className="font-semibold text-[#102A43] text-right">
                        {project.location}
                      </dd>
                    </div>
                  )}

                  {project.clientName && (
                    <div className="py-3.5 flex items-start justify-between gap-4">
                      <dt className="text-[#102A43]/65 font-medium flex items-center gap-1.5 shrink-0">
                        <Building2 className="w-4 h-4 text-[#315B7D]" aria-hidden="true" />
                        <span>Client</span>
                      </dt>
                      <dd className="font-semibold text-[#102A43] text-right">
                        {project.clientName}
                      </dd>
                    </div>
                  )}

                  {project.qty && (
                    <div className="py-3.5 flex items-start justify-between gap-4">
                      <dt className="text-[#102A43]/65 font-medium flex items-center gap-1.5 shrink-0">
                        <Scale className="w-4 h-4 text-[#C83232]" aria-hidden="true" />
                        <span>Steel Quantity</span>
                      </dt>
                      <dd className="font-mono-tech font-semibold text-[#102A43] text-right">
                        {project.qty}
                      </dd>
                    </div>
                  )}

                  {project.duration && (
                    <div className="py-3.5 flex items-start justify-between gap-4">
                      <dt className="text-[#102A43]/65 font-medium flex items-center gap-1.5 shrink-0">
                        <Clock className="w-4 h-4 text-[#315B7D]" aria-hidden="true" />
                        <span>Duration</span>
                      </dt>
                      <dd className="font-mono-tech font-semibold text-[#102A43] text-right">
                        {project.duration}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="mt-7 pt-6 border-t border-[#102A43]/10 flex flex-col gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#C83232] hover:bg-[#A82525] text-white font-semibold text-sm px-6 py-3.5 shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Enquire About Similar Project</span>
                  </a>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center justify-center rounded-md border border-[#102A43]/20 hover:border-[#102A43] text-[#102A43] font-semibold text-sm px-6 py-3 transition-colors"
                  >
                    Submit Project Specifications
                  </Link>
                </div>
              </div>

              {/* Prev / Next Navigation */}
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="rounded-xl bg-white border border-[#102A43]/10 hover:border-[#315B7D] p-4 shadow-sm transition-colors group"
                >
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono-tech uppercase tracking-wider text-[#315B7D]">
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Previous #{prevProject.code}</span>
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#102A43] group-hover:text-[#315B7D] line-clamp-1">
                    {prevProject.projectName}
                  </p>
                </Link>

                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="rounded-xl bg-white border border-[#102A43]/10 hover:border-[#315B7D] p-4 shadow-sm transition-colors text-right group"
                >
                  <span className="inline-flex items-center justify-end gap-1 text-[11px] font-mono-tech uppercase tracking-wider text-[#315B7D]">
                    <span>Next #{nextProject.code}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#102A43] group-hover:text-[#315B7D] line-clamp-1">
                    {nextProject.projectName}
                  </p>
                </Link>
              </div>
            </div>
          </div>

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <section className="mt-16 pt-12 border-t border-[#102A43]/10">
              <div className="flex items-center justify-between gap-4 mb-8">
                <div>
                  <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#C83232]">
                    More In {project.category}
                  </span>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#102A43]">
                    Related Structural Steel Works
                  </h2>
                </div>
                <Link
                  href="/#projects"
                  className="text-sm font-semibold text-[#315B7D] hover:text-[#C83232] transition-colors shrink-0"
                >
                  All Projects &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProjects.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/projects/${rel.slug}`}
                    className="group rounded-xl overflow-hidden bg-white border border-[#102A43]/10 shadow-sm hover:shadow-lg transition-all flex flex-col"
                  >
                    <div className="relative aspect-[4/3] bg-[#102A43] overflow-hidden">
                      <ProjectImage
                        src={rel.src}
                        alt={rel.alt}
                        fallbackLabel={rel.projectName}
                        fill
                        loading="lazy"
                        quality={75}
                        sizes="(max-width: 640px) 94vw, (max-width: 1024px) 47vw, 31vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <h3 className="font-display text-lg font-bold text-[#102A43] group-hover:text-[#315B7D] transition-colors">
                        {rel.projectName}
                      </h3>
                      {(rel.qty || rel.location) && (
                        <p className="mt-2 text-xs text-[#102A43]/70 font-mono-tech">
                          {[rel.location, rel.qty, rel.duration]
                            .filter(Boolean)
                            .join(" • ")}
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
