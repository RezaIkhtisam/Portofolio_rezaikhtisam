"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, SkillCategory } from "@/data/portfolioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRight, CheckCircle2, Code, Database, Palette, Smartphone } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<number>(0);

  const tabIcons = [
    <Code key="0" className="w-4 h-4" />,
    <Smartphone key="1" className="w-4 h-4" />,
    <Database key="2" className="w-4 h-4" />,
    <Palette key="3" className="w-4 h-4" />,
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skill-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentCategory = PORTFOLIO_DATA.skills[activeTab];

  // Collect all skills that have a dedicated GitHub link per point
  const githubPoints = PORTFOLIO_DATA.skills.flatMap((cat) =>
    cat.skills
      .filter((skill) => Boolean(skill.githubUrl))
      .map((skill) => ({ ...skill, category: cat.name }))
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-12 border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          index="02 //"
          title="SKILLS & KEAHLIAN"
          subtitle="TEKNOLOGI WEB, MOBILE, DATABASE & DESIGN"
        />

        {/* Quick Per-Point GitHub Links Banner */}
        {githubPoints.length > 0 && (
          <div className="mb-10 rounded-2xl bg-[#060D1F]/90 border border-[#00F0FF]/25 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#0A1633] border border-[#00F0FF]/30 text-[#00F0FF]">
                <GithubIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#00F0FF] block">
                  // REPOSITORI GITHUB PER BIDANG
                </span>
                <p className="text-xs sm:text-sm text-[#94A3B8]">
                  Klik langsung poin keahlian di bawah ini untuk melihat projek di GitHub.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {githubPoints.map((point) => (
                <a
                  key={point.name}
                  href={point.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#08142A] border border-[#00F0FF]/40 hover:bg-[#00F0FF] hover:text-[#030508] text-xs font-mono text-[#E0F2FE] transition-all swarm-target"
                  data-swarm-target="true"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span className="font-semibold">{point.name}</span>
                  {point.repoLabel && (
                    <span className="opacity-75 hidden sm:inline">({point.repoLabel})</span>
                  )}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Tab Controls */}
        <div className="flex flex-wrap items-center gap-3 mb-12">
          {PORTFOLIO_DATA.skills.map((category: SkillCategory, idx: number) => (
            <button
              key={category.name}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-2.5 px-5 py-3 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer swarm-target ${
                activeTab === idx
                  ? "bg-gradient-to-r from-[#00F0FF] to-[#38BDF8] text-[#030508] font-bold shadow-[0_0_25px_rgba(0,240,255,0.45)]"
                  : "bg-[#060D1F] border border-white/[0.08] text-[#94A3B8] hover:text-white hover:border-[#00F0FF]/40"
              }`}
              data-swarm-target="true"
            >
              <span>{tabIcons[idx]}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Active Category 3D Grid Showcase */}
        <div className="rounded-3xl bg-[#060D1F]/90 border border-[#00F0FF]/25 p-8 md:p-12 relative overflow-hidden shadow-2xl">
          {/* Subtle Electric Gradient Corner */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#00F0FF]/[0.05] blur-3xl pointer-events-none" />

          {/* Category Header */}
          <div className="pb-8 mb-8 border-b border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#00F0FF] block mb-1">
                // KATEGORI 0{activeTab + 1}
              </span>
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-white">
                {currentCategory.name}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#94A3B8] max-w-md font-body">
              {currentCategory.description}
            </p>
          </div>

          {/* Grid of Skill Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentCategory.skills.map((skill) => (
              <div
                key={skill.name}
                className="skill-card group flex flex-col justify-between gap-3 p-4 rounded-xl bg-[#081226] border border-white/[0.06] hover:border-[#00F0FF]/60 hover:shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:-translate-y-1 transition-all duration-300 swarm-target"
                data-swarm-target="true"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#00F0FF]/50 group-hover:bg-[#00F0FF] group-hover:scale-125 group-hover:shadow-[0_0_8px_#00F0FF] transition-all shrink-0" />
                    <span className="font-heading font-semibold text-sm text-[#E0F2FE] group-hover:text-white transition-colors">
                      {skill.name}
                    </span>
                  </div>
                  {skill.tag && (
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/25 shrink-0">
                      {skill.tag}
                    </span>
                  )}
                </div>

                {skill.githubUrl && (
                  <a
                    href={skill.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#060D1F] border border-[#00F0FF]/30 hover:bg-[#00F0FF] hover:text-[#030508] text-xs font-mono text-[#00F0FF] transition-all"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <GithubIcon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{skill.repoLabel || "Lihat di GitHub"}</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Bottom Summary Bar */}
          <div className="mt-10 pt-6 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-[#94A3B8]">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span>SESUAI CURRICULUM VITAE</span>
            </span>
            <span className="text-[#00F0FF]">TOTAL ITEM: {currentCategory.skills.length}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
