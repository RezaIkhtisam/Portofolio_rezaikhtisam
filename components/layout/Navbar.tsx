"use client";

import { useState, useEffect } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-[#030508]/85 backdrop-blur-md border-b border-[#00F0FF]/15 shadow-[0_4px_30px_rgba(0,240,255,0.06)]"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Identity */}
          <a
            href="#"
            className="group flex items-center gap-3 text-sm tracking-wider font-mono uppercase text-[#E0F2FE] swarm-target"
            data-swarm-target="true"
          >
            <div className="w-2.5 h-2.5 rounded-sm bg-[#00F0FF] shadow-[0_0_12px_#00F0FF] group-hover:scale-125 transition-transform duration-200" />
            <span className="font-heading font-bold text-base tracking-tight text-white">
              {PORTFOLIO_DATA.personal.name}
            </span>
            <span className="hidden sm:inline-block text-[11px] text-[#747B8A] border-l border-white/10 pl-3">
              INF // DEV
            </span>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs tracking-[0.16em] uppercase text-[#94A3B8] hover:text-[#00F0FF] transition-colors duration-200 font-mono relative py-1 group swarm-target"
                data-swarm-target="true"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#00F0FF] shadow-[0_0_8px_#00F0FF] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Availability Status & CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={PORTFOLIO_DATA.personal.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#061224] border border-[#00F0FF]/30 hover:border-[#00F0FF] text-[11px] font-mono uppercase tracking-wider text-[#E0F2FE] hover:text-[#00F0FF] transition-all swarm-target"
              data-swarm-target="true"
            >
              <FileText className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span>View CV</span>
            </a>

            <MagneticButton href="#contact" strength={20}>
              <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#00F0FF] to-[#38BDF8] text-[#030508] text-xs font-semibold tracking-wider uppercase hover:shadow-[0_0_20px_rgba(0,240,255,0.6)] transition-all duration-200">
                Contact Me
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </MagneticButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#E0F2FE] hover:text-[#00F0FF] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#030508]/98 backdrop-blur-xl md:hidden flex flex-col justify-between p-8 pt-28">
          <div className="flex flex-col space-y-6">
            <span className="text-xs font-mono tracking-widest text-[#00F0FF] uppercase">
              // Navigation Index
            </span>
            {navLinks.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-heading text-3xl font-bold tracking-tight text-[#E0F2FE] hover:text-[#00F0FF] transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-xs font-mono text-[#747B8A]">0{idx + 1}</span>
              </a>
            ))}
          </div>

          <div className="pt-8 border-t border-white/10 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF]" />
              {PORTFOLIO_DATA.personal.status.location}
            </div>
            <a
              href={PORTFOLIO_DATA.personal.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-[#061224] border border-[#00F0FF]/40 text-[#E0F2FE] font-mono text-sm uppercase tracking-wider"
            >
              <FileText className="w-4 h-4 text-[#00F0FF]" />
              <span>View CV</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-lg bg-gradient-to-r from-[#00F0FF] to-[#38BDF8] text-[#030508] font-semibold text-sm uppercase tracking-wider"
            >
              Contact Developer
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
