"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Play, Pause, RotateCcw, ChevronDown, Compass } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function AutoScrollController() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(0.85); // pixels per frame
  const [isManualOverride, setIsManualOverride] = useState<boolean>(false);
  const [isAtBottom, setIsAtBottom] = useState<boolean>(false);
  const [minimized, setMinimized] = useState<boolean>(false);

  const animationFrameRef = useRef<number | null>(null);
  const isPlayingRef = useRef<boolean>(isPlaying);
  const speedRef = useRef<number>(speed);

  // Keep refs synchronized
  useEffect(() => {
    isPlayingRef.current = isPlaying;
    speedRef.current = speed;
  }, [isPlaying, speed]);

  // Main smooth auto-scroll loop
  const scrollLoop = useCallback(() => {
    if (!isPlayingRef.current) return;

    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const currentScroll = window.scrollY;

    if (currentScroll >= maxScroll - 2) {
      setIsPlaying(false);
      setIsAtBottom(true);
      return;
    }

    window.scrollBy({ top: speedRef.current, left: 0, behavior: "auto" });
    animationFrameRef.current = requestAnimationFrame(scrollLoop);
  }, []);

  // Start or resume auto-scroll
  const resume = useCallback(() => {
    setIsPlaying(true);
    setIsManualOverride(false);
    setIsAtBottom(false);
  }, []);

  // Pause auto-scroll
  const pause = useCallback(() => {
    setIsPlaying(false);
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
  }, []);

  // Restart from top
  const restart = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      resume();
    }, 600);
  }, [resume]);

  // Manage animation frame lifecycle
  useEffect(() => {
    if (prefersReducedMotion) {
      setIsPlaying(false);
      return;
    }

    if (isPlaying) {
      animationFrameRef.current = requestAnimationFrame(scrollLoop);
    } else if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, scrollLoop, prefersReducedMotion]);

  // Listen for user manual scroll to seamlessly pause
  useEffect(() => {
    if (prefersReducedMotion) return;

    let manualTimeout: ReturnType<typeof setTimeout> | undefined;

    const handleUserInteraction = (e: Event) => {
      // If user uses mouse wheel, touchmove, or keydown, pause auto-scroll immediately
      if (isPlayingRef.current) {
        setIsPlaying(false);
        setIsManualOverride(true);

        if (manualTimeout) clearTimeout(manualTimeout);
      }
    };

    window.addEventListener("wheel", handleUserInteraction, { passive: true });
    window.addEventListener("touchmove", handleUserInteraction, { passive: true });
    window.addEventListener("keydown", (e) => {
      if (
        ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Space"].includes(e.code)
      ) {
        handleUserInteraction(e);
      }
    });

    return () => {
      window.removeEventListener("wheel", handleUserInteraction);
      window.removeEventListener("touchmove", handleUserInteraction);
      if (manualTimeout) clearTimeout(manualTimeout);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 select-none">
      <div className="relative group rounded-2xl bg-[#060B17]/90 border border-[#00F0FF]/30 backdrop-blur-md p-3 shadow-[0_0_30px_rgba(0,240,255,0.15)] flex items-center gap-3 text-xs font-mono">
        {/* Electric Glow Corner Accent */}
        <div className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-[#00F0FF] pointer-events-none" />
        <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-[#00F0FF] pointer-events-none" />

        {/* Status Pill Indicator */}
        <div className="flex items-center gap-2 pr-2 border-r border-white/10">
          <span className="relative flex h-2 w-2">
            {isPlaying && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75"></span>
            )}
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${
                isPlaying
                  ? "bg-[#00F0FF]"
                  : isManualOverride
                  ? "bg-amber-400"
                  : "bg-[#747B8A]"
              }`}
            ></span>
          </span>
          <span className="hidden sm:inline-block text-[#E0F2FE]">
            {isAtBottom
              ? "TOUR COMPLETE"
              : isPlaying
              ? "AUTO-SCROLL"
              : isManualOverride
              ? "MANUAL PAUSED"
              : "PAUSED"}
          </span>
        </div>

        {/* Play / Pause Toggle Button */}
        {isPlaying ? (
          <button
            onClick={pause}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00F0FF]/15 border border-[#00F0FF]/40 text-[#00F0FF] hover:bg-[#00F0FF] hover:text-[#08090B] transition-all cursor-pointer"
            title="Pause auto-scroll"
            aria-label="Pause auto-scroll"
          >
            <Pause className="w-3.5 h-3.5 fill-current" />
            <span className="text-[11px] font-semibold">Pause</span>
          </button>
        ) : (
          <button
            onClick={resume}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00F0FF] text-[#08090B] font-semibold hover:bg-white transition-all cursor-pointer shadow-[0_0_15px_rgba(0,240,255,0.4)]"
            title="Resume auto-scroll"
            aria-label="Resume auto-scroll"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span className="text-[11px]">Resume</span>
          </button>
        )}

        {/* Speed Selector (1x / 1.5x / 2x) */}
        <button
          onClick={() => {
            if (speed === 0.85) setSpeed(1.4);
            else if (speed === 1.4) setSpeed(2.2);
            else setSpeed(0.85);
          }}
          className="px-2 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-[#94A3B8] hover:text-[#00F0FF] transition-colors"
          title="Adjust scroll speed"
        >
          {speed === 0.85 ? "1x" : speed === 1.4 ? "1.5x" : "2x"}
        </button>

        {/* Restart Button */}
        <button
          onClick={restart}
          className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-[#94A3B8] hover:text-[#00F0FF] transition-colors"
          title="Restart tour from top"
          aria-label="Restart tour from top"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
