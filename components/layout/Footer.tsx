"use client";

import { useEffect, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { ArrowUp, FileText, Mail, Phone, Zap } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "@/components/ui/Icons";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Footer() {
  const [time, setTime] = useState<string>("");
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setYear(now.getFullYear());
      setTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Jakarta",
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[#00F0FF]/15 bg-[#030508] text-[#747B8A] overflow-hidden">
      {/* Background radial accent glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-28 bg-[#00F0FF]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        {/* Upper tier: Big statement & Return to top */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-16 border-b border-white/[0.06]">
          <div className="lg:col-span-8">
            <span className="text-xs font-mono tracking-widest text-[#00F0FF] uppercase flex items-center gap-2 mb-3">
              <Zap className="w-3.5 h-3.5 animate-pulse text-[#00F0FF]" />
              <span>WEB DEVELOPMENT & TEKNIK INFORMATIKA</span>
            </span>
            <p className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight leading-tight max-w-2xl">
              Membangun aplikasi web yang fungsional, responsif, dan user-friendly dengan teknologi modern.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between h-full space-y-6">
            <MagneticButton onClick={scrollToTop} strength={20}>
              <button
                className="flex items-center gap-3 px-5 py-3 rounded-full bg-[#061224] border border-[#00F0FF]/30 text-xs font-mono uppercase tracking-wider text-[#E0F2FE] hover:border-[#00F0FF] hover:shadow-[0_0_20px_rgba(0,240,255,0.25)] transition-all duration-200 group cursor-pointer"
                aria-label="Back to top"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5 text-[#00F0FF] group-hover:-translate-y-1 transition-transform" />
              </button>
            </MagneticButton>
          </div>
        </div>

        {/* Middle tier: Metadata Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-white/[0.06] text-xs font-mono">
          <div>
            <span className="text-[#00F0FF] tracking-wider uppercase block mb-2">Domisili</span>
            <p className="text-[#E0F2FE]">{PORTFOLIO_DATA.personal.status.location}</p>
          </div>

          <div>
            <span className="text-[#00F0FF] tracking-wider uppercase block mb-2">Waktu Lokal</span>
            <p className="text-[#E0F2FE] font-mono">{time ? `${time} WIB (UTC+7)` : "UTC+7"}</p>
          </div>

          <div>
            <span className="text-[#00F0FF] tracking-wider uppercase block mb-2">Pendidikan</span>
            <p className="text-[#E0F2FE]">S1 Teknik Informatika UTB</p>
          </div>

          <div>
            <span className="text-[#00F0FF] tracking-wider uppercase block mb-2">Email & Telepon</span>
            <a
              href={`mailto:${PORTFOLIO_DATA.personal.contact.email}`}
              className="text-[#E0F2FE] hover:text-[#00F0FF] transition-colors truncate block"
            >
              {PORTFOLIO_DATA.personal.contact.email}
            </a>
            <a
              href={PORTFOLIO_DATA.personal.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#94A3B8] hover:text-[#00F0FF] transition-colors block mt-1"
            >
              {PORTFOLIO_DATA.personal.contact.phone}
            </a>
          </div>
        </div>

        {/* Bottom tier: Direct Contact & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-12 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${PORTFOLIO_DATA.personal.contact.email}`}
              className="flex items-center gap-2 hover:text-[#00F0FF] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#00F0FF]" />
              <span>Email</span>
            </a>
            <a
              href={PORTFOLIO_DATA.personal.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#00F0FF] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#00F0FF]" />
              <span>WhatsApp</span>
            </a>
            {PORTFOLIO_DATA.personal.contact.github && (
              <a
                href={PORTFOLIO_DATA.personal.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#00F0FF] transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-[#00F0FF]" />
                <span>GitHub</span>
              </a>
            )}
            {PORTFOLIO_DATA.personal.contact.linkedin && (
              <a
                href={PORTFOLIO_DATA.personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#00F0FF] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4 text-[#00F0FF]" />
                <span>LinkedIn</span>
              </a>
            )}
            {PORTFOLIO_DATA.personal.contact.instagram && (
              <a
                href={PORTFOLIO_DATA.personal.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#00F0FF] transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#00F0FF]" />
                <span>Instagram ({PORTFOLIO_DATA.personal.contact.instagramHandle || "@ikhtisamreza"})</span>
              </a>
            )}
            <a
              href={PORTFOLIO_DATA.personal.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#00F0FF] transition-colors"
            >
              <FileText className="w-4 h-4 text-[#00F0FF]" />
              <span>View CV</span>
            </a>
          </div>

          <div className="text-right text-[11px] text-[#747B8A]">
            <p>© {year} {PORTFOLIO_DATA.personal.name}. All rights reserved.</p>
            <p className="text-[10px] text-white/30 mt-0.5">
              Built with Next.js & Tailwind CSS.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
