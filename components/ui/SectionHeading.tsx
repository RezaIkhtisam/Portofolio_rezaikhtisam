"use client";

import { useId } from "react";
import { Zap } from "lucide-react";

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({ index, title, subtitle, className = "" }: SectionHeadingProps) {
  const id = useId();

  return (
    <div className={`mb-12 md:mb-20 ${className}`}>
      {/* Category Eyebrow with energy marker */}
      <div className="flex items-center gap-3 mb-3 text-xs md:text-sm tracking-[0.25em] uppercase font-mono text-[#747B8A]">
        <div className="flex items-center gap-1.5 text-[#00F0FF] font-semibold">
          <Zap className="w-3.5 h-3.5 text-[#00F0FF] animate-pulse" />
          <span>{index}</span>
        </div>
        <span className="w-8 h-[1px] bg-gradient-to-r from-[#00F0FF]/50 to-transparent" />
        {subtitle && <span className="text-[#94A3B8]">{subtitle}</span>}
      </div>

      {/* Main Headline */}
      <h2
        id={id}
        className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08] uppercase"
      >
        <span className="bg-gradient-to-r from-white via-[#E0F2FE] to-[#38BDF8] bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
    </div>
  );
}
