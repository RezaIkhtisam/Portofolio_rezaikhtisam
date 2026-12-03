"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Cpu, Globe, GraduationCap, Layers, Sparkles, Terminal } from "lucide-react";
import { ElectricBorder } from "@/components/ui/ElectricBorder";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-12 border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          index="01 //"
          title={PORTFOLIO_DATA.personal.about.headline}
          subtitle={PORTFOLIO_DATA.personal.about.subheadline}
        />

        {/* Editorial Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Narrative Biography & Education */}
          <div className="lg:col-span-7 space-y-6">
            <p className="font-heading text-xl sm:text-2xl text-[#E0F2FE] leading-snug font-medium">
              {PORTFOLIO_DATA.personal.about.lead}
            </p>

            <div className="space-y-4 text-sm sm:text-base text-[#94A3B8] leading-relaxed font-body">
              {PORTFOLIO_DATA.personal.about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Education & Spoken Languages Cards */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-7">
                <ElectricBorder glowColor="#00F0FF">
                  <div className="p-6 space-y-3 h-full">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#00F0FF] uppercase tracking-wider">
                      <GraduationCap className="w-4 h-4 text-[#00F0FF]" />
                      <span>Pendidikan</span>
                    </div>

                    <h4 className="font-heading text-lg font-bold text-white">
                      {PORTFOLIO_DATA.personal.about.education.degree}
                    </h4>

                    <p className="text-xs font-mono text-[#94A3B8]">
                      {PORTFOLIO_DATA.personal.about.education.institution} · {PORTFOLIO_DATA.personal.about.education.period}
                    </p>

                    <div className="inline-block px-3 py-1 rounded-md bg-[#00F0FF]/15 border border-[#00F0FF]/30 text-xs font-mono text-[#00F0FF]">
                      {PORTFOLIO_DATA.personal.about.education.status}
                    </div>
                  </div>
                </ElectricBorder>
              </div>

              <div className="sm:col-span-5">
                <ElectricBorder glowColor="#38BDF8">
                  <div className="p-6 space-y-3 h-full">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#38BDF8] uppercase tracking-wider">
                      <Globe className="w-4 h-4 text-[#38BDF8]" />
                      <span>Bahasa</span>
                    </div>

                    <div className="space-y-2.5 pt-1">
                      {PORTFOLIO_DATA.personal.about.languages.map((lang) => (
                        <div
                          key={lang.name}
                          className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#08142A] border border-white/10 text-xs font-mono"
                        >
                          <span className="text-white font-medium">{lang.name}</span>
                          <span className="text-[#00F0FF]">{lang.note}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </ElectricBorder>
              </div>
            </div>
          </div>

          {/* Right Column: Key Areas of Focus */}
          <div ref={cardRef} className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#00F0FF] block mb-2">
              // FOKUS & BIDANG KEAHLIAN
            </span>

            {PORTFOLIO_DATA.personal.about.interests.map((interest, idx) => (
              <div
                key={idx}
                className="group p-5 rounded-2xl bg-[#060D1F] border border-white/[0.08] hover:border-[#00F0FF]/50 hover:shadow-[0_0_25px_rgba(0,240,255,0.15)] transition-all duration-300 swarm-target"
                data-swarm-target="true"
              >
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-[#0A1633] text-[#00F0FF] border border-[#00F0FF]/30 group-hover:scale-110 group-hover:bg-[#00F0FF] group-hover:text-[#030508] transition-all duration-300">
                    {idx === 0 && <Cpu className="w-5 h-5" />}
                    {idx === 1 && <Layers className="w-5 h-5" />}
                    {idx === 2 && <Terminal className="w-5 h-5" />}
                    {idx === 3 && <Sparkles className="w-5 h-5" />}
                  </div>

                  <div>
                    <h4 className="font-heading font-semibold text-base text-white group-hover:text-[#00F0FF] transition-colors">
                      {interest.label}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#94A3B8] font-body mt-1">
                      {interest.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
