"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, ExperienceItem } from "@/data/portfolioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Briefcase, CheckCircle2, Code2, GraduationCap, Server } from "lucide-react";

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".exp-card");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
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
  }, []);

  const getCategoryIcon = (category: ExperienceItem["category"]) => {
    switch (category) {
      case "PKL / Magang":
        return <Server className="w-4 h-4 text-[#00F0FF]" />;
      case "Pengalaman Kerja":
        return <Briefcase className="w-4 h-4 text-[#00F0FF]" />;
      case "Projek":
        return <Code2 className="w-4 h-4 text-[#00F0FF]" />;
      case "Pendidikan":
        return <GraduationCap className="w-4 h-4 text-[#00F0FF]" />;
    }
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-12 border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          index="04 //"
          title="PENGALAMAN & PENDIDIKAN"
          subtitle="RIWAYAT PKL, PENGALAMAN KERJA, PROJEK & STUDI"
        />

        {/* Experience 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PORTFOLIO_DATA.experiences.map((item: ExperienceItem) => (
            <div
              key={item.id}
              className="exp-card group relative rounded-2xl bg-[#060D1F] border border-white/[0.08] hover:border-[#00F0FF]/50 p-6 md:p-8 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] flex flex-col justify-between swarm-target"
              data-swarm-target="true"
            >
              <div>
                {/* Header: Category & Period */}
                <div className="flex items-center justify-between gap-3 mb-4 text-xs font-mono">
                  <div className="flex items-center gap-2 text-[#00F0FF]">
                    {getCategoryIcon(item.category)}
                    <span className="uppercase tracking-wider font-semibold">
                      {item.category}
                    </span>
                  </div>
                  <span className="text-[#94A3B8]">{item.period}</span>
                </div>

                {/* Title */}
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white group-hover:text-[#00F0FF] transition-colors mb-1">
                  {item.title}
                </h3>

                {/* Organization */}
                <p className="text-xs sm:text-sm font-mono text-[#38BDF8] mb-4">
                  {item.organization}
                </p>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-5">
                  {item.description}
                </p>

                {/* Responsibilities */}
                <div className="space-y-2 mb-6">
                  {item.responsibilities.map((resp, rIdx) => (
                    <div
                      key={rIdx}
                      className="flex items-start gap-2 text-xs font-mono text-[#E0F2FE]/90"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00F0FF] shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies chips */}
              <div className="pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
                {item.technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md bg-[#0A1633] border border-[#00F0FF]/20 text-[11px] font-mono text-[#E0F2FE]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
