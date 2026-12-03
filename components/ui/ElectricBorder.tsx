"use client";

import React from "react";

interface ElectricBorderProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  active?: boolean;
}

export function ElectricBorder({
  children,
  className = "",
  glowColor = "#00F0FF",
  active = false,
}: ElectricBorderProps) {
  return (
    <div
      className={`relative group rounded-2xl p-[1px] transition-all duration-500 overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(0, 240, 255, 0.15) 50%, rgba(255,255,255,0.04) 100%)`,
      }}
    >
      {/* Dynamic Electric Light Ray around border */}
      <div
        className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${glowColor}44, transparent 40%)`,
        }}
      />

      {/* Subtle Electric Lightning Beam */}
      <div
        className="absolute inset-0 opacity-40 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
        style={{
          boxShadow: `inset 0 0 16px ${glowColor}22`,
        }}
      />

      {/* Content wrapper */}
      <div className="relative rounded-2xl bg-[#080D1A]/90 backdrop-blur-sm h-full w-full">
        {children}
      </div>
    </div>
  );
}
