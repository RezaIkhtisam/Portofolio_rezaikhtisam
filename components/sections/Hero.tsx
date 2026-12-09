"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { withBasePath } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowDown, ArrowUpRight, FileText, MapPin, Terminal, UserCheck, Zap } from "lucide-react";
import { GithubIcon, InstagramIcon } from "@/components/ui/Icons";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const [photoHovered, setPhotoHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-fade",
        { opacity: 0, y: 35 },
        { opacity: 1, y: 0, stagger: 0.12, duration: 0.9, delay: 0.2 }
      ).fromTo(
        profileRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 1.1, ease: "back.out(1.4)" },
        "-=0.7"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // 3D Parallax Tilt for Profile Frame
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!profileRef.current) return;
    const rect = profileRef.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setTilt({
      x: -(y / (rect.height / 2)) * 12,
      y: (x / (rect.width / 2)) * 12,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setPhotoHovered(false);
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-12 px-6 md:px-12 overflow-hidden"
    >
      {/* Subtle Radial Electric Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#00F0FF]/[0.05] blur-[150px] pointer-events-none" />

      {/* Top Header Tagline */}
      <div className="max-w-7xl mx-auto w-full z-10 flex items-center justify-between">
        <div className="hero-fade flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-[#94A3B8]">
          <span className="w-2 h-2 rounded-full bg-[#00F0FF] shadow-[0_0_10px_#00F0FF] animate-pulse" />
          <span>PORTFOLIO // WEB & MOBILE DEVELOPER</span>
        </div>

        <div className="hero-fade hidden sm:flex items-center gap-2 text-xs font-mono text-[#00F0FF]">
          <Terminal className="w-3.5 h-3.5" />
          <span>SYSTEM_STATUS: ONLINE</span>
        </div>
      </div>

      {/* Main Hero Showcase: Text & Full-Frame Profile Photo */}
      <div className="max-w-7xl mx-auto w-full my-auto py-10 z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Introductions & Identity */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="hero-fade flex items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full bg-[#06142E] border border-[#00F0FF]/30 text-xs font-mono text-[#00F0FF] tracking-wider uppercase">
              {PORTFOLIO_DATA.personal.hero.greeting}
            </span>
          </div>

          <h1
            ref={headlineRef}
            className="hero-fade font-heading text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[0.96] uppercase mb-4"
          >
            <span className="bg-gradient-to-r from-white via-[#E0F2FE] to-[#38BDF8] bg-clip-text text-transparent">
              {PORTFOLIO_DATA.personal.hero.headline}
            </span>
          </h1>

          <div className="hero-fade flex items-center gap-3 text-base sm:text-xl font-mono text-[#00F0FF] font-semibold mb-6">
            <Zap className="w-4 h-4 text-[#00F0FF] animate-bounce shrink-0" />
            <span>{PORTFOLIO_DATA.personal.hero.identity}</span>
          </div>

          <p className="hero-fade text-sm sm:text-base md:text-lg text-[#94A3B8] max-w-xl font-normal leading-relaxed mb-10">
            {PORTFOLIO_DATA.personal.hero.tagline}
          </p>

          <div className="hero-fade flex flex-wrap items-center gap-4">
            <MagneticButton href="#projects" strength={24}>
              <span className="flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#00F0FF] to-[#38BDF8] text-[#030508] font-bold text-xs uppercase tracking-widest hover:shadow-[0_0_30px_rgba(0,240,255,0.7)] transition-all cursor-pointer">
                {PORTFOLIO_DATA.personal.hero.ctaPrimary}
                <ArrowDown className="w-4 h-4" />
              </span>
            </MagneticButton>

            <MagneticButton
              href={PORTFOLIO_DATA.personal.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              strength={18}
            >
              <span className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#061224] border border-[#00F0FF]/40 text-[#E0F2FE] hover:border-[#00F0FF] hover:text-[#00F0FF] hover:shadow-[0_0_20px_rgba(0,240,255,0.25)] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer">
                <FileText className="w-3.5 h-3.5 text-[#00F0FF]" />
                <span>{PORTFOLIO_DATA.personal.hero.ctaSecondary}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </MagneticButton>
          </div>

          {/* Quick Social Links (Instagram & GitHub) */}
          <div className="hero-fade flex flex-wrap items-center gap-3 mt-6">
            {PORTFOLIO_DATA.personal.contact.instagram && (
              <a
                href={PORTFOLIO_DATA.personal.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#060D1F] border border-white/10 hover:border-[#00F0FF]/60 text-xs font-mono text-[#E0F2FE] hover:text-[#00F0FF] transition-all swarm-target"
                data-swarm-target="true"
              >
                <InstagramIcon className="w-3.5 h-3.5 text-[#00F0FF]" />
                <span>IG: {PORTFOLIO_DATA.personal.contact.instagramHandle}</span>
                <ArrowUpRight className="w-3 h-3 opacity-70" />
              </a>
            )}

            {PORTFOLIO_DATA.personal.contact.github && (
              <a
                href={PORTFOLIO_DATA.personal.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#060D1F] border border-white/10 hover:border-[#00F0FF]/60 text-xs font-mono text-[#E0F2FE] hover:text-[#00F0FF] transition-all swarm-target"
                data-swarm-target="true"
              >
                <GithubIcon className="w-3.5 h-3.5 text-[#00F0FF]" />
                <span>GitHub: @RezaIkhtisam</span>
                <ArrowUpRight className="w-3 h-3 opacity-70" />
              </a>
            )}
          </div>
        </div>

        {/* Right Column: Full-Box Futuristic Photo Frame */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <div
            ref={profileRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setPhotoHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transition: photoHovered ? "none" : "transform 0.5s ease-out",
            }}
            className="relative w-72 h-88 sm:w-84 sm:h-[420px] md:w-92 md:h-[450px] rounded-3xl p-[2px] bg-gradient-to-b from-[#00F0FF]/60 via-[#38BDF8]/25 to-[#00F0FF]/50 shadow-[0_0_55px_rgba(0,240,255,0.25)] cursor-pointer group swarm-target"
            data-swarm-target="true"
          >
            {/* Outer Subtle Rotating Sci-Fi Ring */}
            <div className="absolute -inset-3.5 rounded-[34px] border border-[#00F0FF]/25 border-dashed animate-[spin_60s_linear_infinite] pointer-events-none" />

            {/* Inner Full-Bleed Photo Container */}
            <div className="relative w-full h-full rounded-[22px] bg-[#060D1F] overflow-hidden">
              {PORTFOLIO_DATA.personal.photoUrl && !imgError ? (
                <img
                  src={withBasePath(PORTFOLIO_DATA.personal.photoUrl)}
                  alt={PORTFOLIO_DATA.personal.name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#060D1F]">
                  <UserCheck className="w-20 h-20 text-[#00F0FF]" />
                </div>
              )}

              {/* Subtle Electric Scan & Bottom Contrast Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#030508]/85 via-transparent to-[#030508]/25 pointer-events-none" />

              {/* Minimal Top-Left Status Badge */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#030508]/75 backdrop-blur-md border border-[#00F0FF]/40 text-[#00F0FF]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping" />
                  <span>ONLINE</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#030508]/75 backdrop-blur-md border border-white/15 text-[#E0F2FE]">
                  UTB // INF
                </span>
              </div>

              {/* Minimal Bottom Identity Overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 pointer-events-none">
                <div>
                  <h3 className="font-heading font-bold text-base sm:text-lg text-white leading-tight drop-shadow">
                    {PORTFOLIO_DATA.personal.name}
                  </h3>
                  <p className="text-[11px] font-mono text-[#00F0FF] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" />
                    <span>Subang, Indonesia</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Corner Bracket Marks */}
            <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-[#00F0FF] pointer-events-none" />
            <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-[#00F0FF] pointer-events-none" />
            <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-[#00F0FF] pointer-events-none" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-[#00F0FF] pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Bottom Bar: Scroll Indicator */}
      <div className="max-w-7xl mx-auto w-full z-10 flex items-center justify-between pt-6 border-t border-white/[0.06] text-xs font-mono text-[#94A3B8]">
        <div className="flex items-center gap-3">
          <span className="text-[#00F0FF]">SCROLL DOWN TO EXPLORE</span>
          <span className="w-8 h-[1px] bg-[#00F0FF]/50 inline-block" />
        </div>

        <div className="hidden md:flex items-center gap-6 text-[11px]">
          <span>LOCATION: {PORTFOLIO_DATA.personal.status.location}</span>
          <span>TIMEZONE: {PORTFOLIO_DATA.personal.status.timezone}</span>
        </div>
      </div>
    </section>
  );
}
