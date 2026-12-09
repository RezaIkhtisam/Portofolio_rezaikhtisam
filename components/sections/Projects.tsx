"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, Project, ProjectScreenImage } from "@/data/portfolioData";
import { withBasePath } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  FolderGit2,
  Layers,
  Monitor,
  Server,
  Smartphone,
  X,
  ZoomIn,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { MagneticButton } from "@/components/ui/MagneticButton";

type FilterOption = "Semua" | "Web Developer" | "Mobile Developer" | "Sistem & Jaringan";

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("Semua");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeScreenIdx, setActiveScreenIdx] = useState<number>(0);
  const [zoomedImage, setZoomedImage] = useState<ProjectScreenImage | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".project-card");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeFilter]);

  // Close lightbox or modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (zoomedImage) setZoomedImage(null);
        else setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [zoomedImage]);

  const filters: FilterOption[] = [
    "Semua",
    "Web Developer",
    "Mobile Developer",
    "Sistem & Jaringan",
  ];

  const filteredProjects =
    activeFilter === "Semua"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.filterGroup === activeFilter);

  const openProjectModal = (project: Project) => {
    setSelectedProject(project);
    setActiveScreenIdx(0);
    setZoomedImage(null);
  };

  const getProjectIcon = (group: Project["filterGroup"]) => {
    switch (group) {
      case "Web Developer":
        return <Monitor className="w-8 h-8" />;
      case "Mobile Developer":
        return <Smartphone className="w-8 h-8" />;
      case "Sistem & Jaringan":
        return <Server className="w-8 h-8" />;
      default:
        return <Layers className="w-8 h-8" />;
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-12 border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          index="03 //"
          title="PROJEK & GITHUB"
          subtitle="LIHAT PROJEK LARAVEL, REPOSITORI MOBILE & IMPLEMENTASI SISTEM"
        />

        {/* Per-Point GitHub Directory & Category Filter */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer swarm-target ${
                  activeFilter === filter
                    ? "bg-gradient-to-r from-[#00F0FF] to-[#38BDF8] text-[#030508] font-bold shadow-[0_0_20px_rgba(0,240,255,0.45)]"
                    : "bg-[#060D1F] border border-white/[0.08] text-[#94A3B8] hover:text-white hover:border-[#00F0FF]/40"
                }`}
                data-swarm-target="true"
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Direct GitHub Profile Link */}
          {PORTFOLIO_DATA.personal.contact.github && (
            <a
              href={PORTFOLIO_DATA.personal.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#061224] border border-[#00F0FF]/35 hover:border-[#00F0FF] text-xs font-mono text-[#E0F2FE] hover:text-[#00F0FF] transition-all self-start lg:self-auto swarm-target"
              data-swarm-target="true"
            >
              <GithubIcon className="w-4 h-4 text-[#00F0FF]" />
              <span>GitHub: @RezaIkhtisam</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {/* Project List */}
        <div className="space-y-12 md:space-y-16">
          {filteredProjects.map((project: Project, index: number) => (
            <article
              key={project.id}
              className="project-card group relative rounded-3xl bg-[#060D1F] border border-white/[0.08] hover:border-[#00F0FF]/50 transition-all duration-500 p-8 md:p-12 overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(0,240,255,0.2)] swarm-target"
              data-swarm-target="true"
            >
              {/* Electric Corner Accent Glow */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#00F0FF]/[0.03] group-hover:bg-[#00F0FF]/[0.08] blur-3xl transition-all duration-500 pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Side: Project Metadata & Description */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    {/* Index & Category */}
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[#94A3B8] mb-4">
                      <span className="text-[#00F0FF] font-bold">0{index + 1}</span>
                      <span className="w-6 h-[1px] bg-[#00F0FF]/40" />
                      <span>{project.category}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                      <span>{project.year}</span>
                    </div>

                    {/* Title */}
                    <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white group-hover:text-[#00F0FF] transition-colors duration-300 mb-3 tracking-tight">
                      {project.title}
                    </h3>

                    {/* Tagline */}
                    <p className="text-sm font-medium text-[#38BDF8] font-mono mb-4">
                      {project.tagline}
                    </p>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed mb-6 font-body">
                      {project.description}
                    </p>

                    {/* Key Highlights */}
                    <div className="space-y-2 mb-6">
                      {project.highlights.map((item, hIdx) => (
                        <div
                          key={hIdx}
                          className="flex items-start gap-2.5 px-3.5 py-2 rounded-lg bg-[#08142A] border border-[#00F0FF]/20 text-xs font-mono text-[#E0F2FE]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00F0FF] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap items-center gap-2 mb-7">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-[#081226] border border-white/[0.08] text-xs font-mono text-[#94A3B8] group-hover:text-[#E0F2FE] group-hover:border-[#00F0FF]/30 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions: View Projek & GitHub Repository */}
                  <div className="flex flex-wrap items-center gap-4">
                    {project.hasViewModal && (
                      <MagneticButton onClick={() => openProjectModal(project)} strength={18}>
                        <button
                          type="button"
                          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F0FF] to-[#38BDF8] text-[#030508] font-bold text-xs uppercase tracking-wider hover:shadow-[0_0_20px_rgba(0,240,255,0.7)] transition-all cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                          <span>View Projek</span>
                        </button>
                      </MagneticButton>
                    )}

                    {project.liveUrl && (
                      <MagneticButton href={project.liveUrl} target="_blank" rel="noopener noreferrer" strength={18}>
                        <span className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#061224] border border-[#00F0FF]/40 text-[#00F0FF] hover:bg-[#00F0FF] hover:text-[#030508] font-bold text-xs uppercase tracking-wider transition-all cursor-pointer">
                          Live Website
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </MagneticButton>
                    )}

                    {project.githubUrl && (
                      <MagneticButton href={project.githubUrl} target="_blank" rel="noopener noreferrer" strength={15}>
                        <span className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#061224] border border-[#00F0FF]/40 text-[#E0F2FE] hover:border-[#00F0FF] hover:text-[#00F0FF] text-xs font-mono uppercase tracking-wider transition-all cursor-pointer">
                          <GithubIcon className="w-3.5 h-3.5 text-[#00F0FF]" />
                          <span>
                            {project.repoLabel ? `GitHub: ${project.repoLabel}` : "Lihat di GitHub"}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </MagneticButton>
                    )}
                  </div>
                </div>

                {/* Right Side: Cover Image Preview or Fallback Card */}
                <div className="lg:col-span-5">
                  <div
                    onClick={() => openProjectModal(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") openProjectModal(project);
                    }}
                    className="relative rounded-2xl bg-[#081226] border border-white/[0.08] aspect-[4/3] flex flex-col justify-between overflow-hidden group-hover:border-[#00F0FF]/50 transition-all cursor-pointer"
                  >
                    {project.coverImage ? (
                      <>
                        {/* Full-bleed Preview Image */}
                        <img
                          src={withBasePath(project.coverImage)}
                          alt={project.coverAlt || project.title}
                          className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                        />

                        {/* Subtle Dark Gradient Overlay for Readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#030508]/90 via-[#030508]/20 to-[#030508]/45 pointer-events-none" />

                        {/* Top Bar Overlay */}
                        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono px-5 pt-4">
                          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#030508]/75 backdrop-blur-md border border-white/10">
                            <div className="w-2 h-2 rounded-full bg-[#00F0FF]" />
                            <span className="text-[#E0F2FE]">{project.filterGroup.toUpperCase()}</span>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-[#030508]/75 backdrop-blur-md border border-[#00F0FF]/35 text-[#00F0FF]">
                            PREVIEW
                          </span>
                        </div>

                        {/* Bottom Bar Overlay */}
                        <div className="relative z-10 flex items-center justify-between text-xs font-mono px-5 pb-4 pt-6">
                          <span className="text-[#E0F2FE] font-semibold truncate pr-3 drop-shadow">
                            {project.title}
                          </span>
                          <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00F0FF] text-[#030508] font-bold text-[11px] shadow-[0_0_15px_rgba(0,240,255,0.5)]">
                            <Eye className="w-3.5 h-3.5" />
                            <span>VIEW PROJEK</span>
                          </span>
                        </div>
                      </>
                    ) : (
                      <div className="p-6 h-full flex flex-col justify-between">
                        {/* Top Cyber Window Bar */}
                        <div className="flex items-center justify-between text-xs font-mono text-[#747B8A] pb-3 border-b border-white/[0.06]">
                          <div className="flex items-center gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#00F0FF]" />
                            <div className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]/60" />
                            <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                          </div>
                          <span className="text-[#00F0FF]">{project.filterGroup.toUpperCase()}</span>
                        </div>

                        {/* Central Futuristic Graphic */}
                        <div className="my-auto flex flex-col items-center justify-center text-center p-4 space-y-4">
                          <div className="w-16 h-16 rounded-2xl bg-[#030508] border border-[#00F0FF]/40 flex items-center justify-center text-[#00F0FF] group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] transition-all duration-300">
                            {getProjectIcon(project.filterGroup)}
                          </div>
                          <div>
                            <span className="text-xs font-mono text-[#00F0FF] uppercase tracking-widest block mb-1">
                              {project.githubUrl ? "GITHUB REPOSITORY READY" : "KLIK UNTUK VIEW PROJEK"}
                            </span>
                            <p className="text-sm font-semibold text-white">
                              {project.title}
                            </p>
                          </div>
                        </div>

                        {/* Bottom Status */}
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8] pt-3 border-t border-white/[0.06]">
                          <span>{project.year}</span>
                          <span className="text-[#00F0FF] flex items-center gap-1">
                            <Eye className="w-3.5 h-3.5" />
                            <span>VIEW PROJEK</span>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive "View Projek" Showcase Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#030508]/85 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl bg-[#060D1F] border border-[#00F0FF]/40 shadow-[0_0_60px_rgba(0,240,255,0.25)] overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#081226]">
              <div className="flex items-center gap-2.5 text-xs font-mono text-[#00F0FF]">
                <FolderGit2 className="w-4 h-4" />
                <span className="uppercase tracking-wider">{selectedProject.category}</span>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-[#00F0FF]/20 text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
                aria-label="Tutup preview projek"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-2">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              {/* Interactive Module / Screen Tabs */}
              {selectedProject.previewScreens && selectedProject.previewScreens.length > 0 && (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.previewScreens.map((screen, idx) => (
                      <button
                        key={screen.label}
                        onClick={() => setActiveScreenIdx(idx)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                          activeScreenIdx === idx
                            ? "bg-[#00F0FF] text-[#030508] font-bold"
                            : "bg-[#08142A] border border-white/10 text-[#94A3B8] hover:text-white"
                        }`}
                      >
                        {screen.label}
                      </button>
                    ))}
                  </div>

                  {/* Active Preview Screen Panel */}
                  {(() => {
                    const activeScreen =
                      selectedProject.previewScreens[activeScreenIdx] ||
                      selectedProject.previewScreens[0];
                    return (
                      <div className="rounded-2xl bg-[#030508] border border-[#00F0FF]/30 p-5 sm:p-6 space-y-4">
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#00F0FF] pb-3 border-b border-white/10">
                          <span>{activeScreen.label}</span>
                          <span>
                            {activeScreen.images && activeScreen.images.length > 0
                              ? "SCREENSHOT PROJEK"
                              : "DETAIL SISTEM"}
                          </span>
                        </div>

                        <h4 className="font-heading text-xl font-bold text-white">
                          {activeScreen.title}
                        </h4>

                        <p className="text-sm text-[#94A3B8] leading-relaxed">
                          {activeScreen.description}
                        </p>

                        {/* Render Screenshots ONLY when screen.images exists */}
                        {activeScreen.images && activeScreen.images.length > 0 && (
                          <div
                            className={`grid gap-4 pt-2 ${
                              activeScreen.images.length === 1
                                ? "grid-cols-1"
                                : activeScreen.images.length === 2
                                ? "grid-cols-1 md:grid-cols-2"
                                : "grid-cols-1 md:grid-cols-3"
                            }`}
                          >
                            {activeScreen.images.map((img) => (
                              <div
                                key={img.src}
                                onClick={() => setZoomedImage(img)}
                                className="group/img relative rounded-xl bg-[#060D1F] border border-white/10 hover:border-[#00F0FF]/60 overflow-hidden cursor-zoom-in transition-all"
                              >
                                <div className="relative h-64 sm:h-72 w-full bg-[#050A14] flex items-center justify-center p-2">
                                  <img
                                    src={withBasePath(img.src)}
                                    alt={img.caption}
                                    className="max-h-full max-w-full object-contain rounded-md group-hover/img:scale-[1.02] transition-transform duration-300"
                                  />
                                  <div className="absolute top-2 right-2 p-1.5 rounded-lg bg-[#030508]/80 border border-white/15 text-[#00F0FF] opacity-80 group-hover/img:opacity-100">
                                    <ZoomIn className="w-3.5 h-3.5" />
                                  </div>
                                </div>
                                <div className="px-3.5 py-2.5 border-t border-white/10 bg-[#081226]">
                                  <span className="text-[11px] font-mono text-[#00F0FF] block">
                                    {img.label}
                                  </span>
                                  <p className="text-xs text-[#E0F2FE] mt-0.5">{img.caption}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2 pt-2">
                          {activeScreen.badges.map((badge) => (
                            <span
                              key={badge}
                              className="px-2.5 py-1 rounded-md bg-[#0A1633] border border-[#00F0FF]/30 text-[11px] font-mono text-[#00F0FF]"
                            >
                              {badge}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* Highlights List */}
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#00F0FF] block">
                  {"// Ringkasan Implementasi"}
                </span>
                {selectedProject.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm font-mono text-[#E0F2FE]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00F0FF] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="px-6 py-4 border-t border-white/10 bg-[#081226] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-3">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F0FF] to-[#38BDF8] text-[#030508] font-bold text-xs uppercase tracking-wider hover:shadow-[0_0_20px_rgba(0,240,255,0.6)] transition-all"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>Buka di GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}

                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#061224] border border-[#00F0FF]/40 text-[#00F0FF] font-bold text-xs uppercase tracking-wider hover:bg-[#00F0FF] hover:text-[#030508] transition-all"
                  >
                    <span>Kunjungi Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-full border border-white/15 text-xs font-mono text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox for Zooming Screenshot */}
      {zoomedImage && (
        <div
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center p-4 sm:p-8 bg-[#030508]/95 backdrop-blur-lg"
          onClick={() => setZoomedImage(null)}
        >
          <div className="w-full max-w-5xl flex items-center justify-between mb-3">
            <div className="text-xs font-mono">
              <span className="text-[#00F0FF] font-bold">{zoomedImage.label}</span>
              <span className="text-[#94A3B8] ml-3">{zoomedImage.caption}</span>
            </div>
            <button
              onClick={() => setZoomedImage(null)}
              className="p-2 rounded-lg bg-white/10 hover:bg-[#00F0FF] hover:text-[#030508] text-white transition-colors cursor-pointer"
              aria-label="Tutup zoom gambar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <img
            src={withBasePath(zoomedImage.src)}
            alt={zoomedImage.caption}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] max-w-full object-contain rounded-xl border border-[#00F0FF]/40 shadow-[0_0_40px_rgba(0,240,255,0.2)]"
          />
        </div>
      )}
    </section>
  );
}
