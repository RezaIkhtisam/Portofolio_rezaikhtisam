"use client";

import { useEffect, useRef, useState } from "react";
import { Zap, ArrowRight, ShieldCheck } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface IntroLoadingScreenProps {
  onComplete: () => void;
}

export function IntroLoadingScreen({ onComplete }: IntroLoadingScreenProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("INITIALIZING CORE SYSTEMS...");
  const [exiting, setExiting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Procedural Lightning Animation on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let animationFrameId: number;

    const createLightningBolt = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      displace: number
    ) => {
      if (displace < 9) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = "#00F0FF";
        ctx.lineWidth = 1.4;
        ctx.shadowColor = "#00F0FF";
        ctx.shadowBlur = 12;
        ctx.stroke();
        return;
      }

      const midX = (x1 + x2) / 2 + (Math.random() - 0.5) * displace;
      const midY = (y1 + y2) / 2 + (Math.random() - 0.5) * displace;

      createLightningBolt(x1, y1, midX, midY, displace / 2);
      createLightningBolt(midX, midY, x2, y2, displace / 2);
    };

    let frame = 0;
    const render = () => {
      frame++;
      // Smooth fade persistence for electric lightning afterglow
      ctx.fillStyle = "rgba(3, 5, 8, 0.25)";
      ctx.fillRect(0, 0, width, height);

      // Periodically trigger cinematic lightning arcs
      if (frame % 20 === 0 || Math.random() < 0.09) {
        const cx = width / 2;
        const cy = height / 2;
        const angle = Math.random() * Math.PI * 2;
        const dist1 = 70 + Math.random() * 60;
        const dist2 = 260 + Math.random() * 140;

        const x1 = cx + Math.cos(angle) * dist1;
        const y1 = cy + Math.sin(angle) * dist1;
        const x2 = cx + Math.cos(angle + (Math.random() - 0.5) * 0.9) * dist2;
        const y2 = cy + Math.sin(angle + (Math.random() - 0.5) * 0.9) * dist2;

        createLightningBolt(x1, y1, x2, y2, 85);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // Loading Progress Timer
  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setStatusText("SYSTEM INITIALIZATION COMPLETE // LAUNCHING...");
          setTimeout(() => {
            setExiting(true);
            setTimeout(onComplete, 800);
          }, 800);
          return 100;
        }

        // Smooth gradual increment so loading takes around 4.5 to 5 seconds
        const step = Math.random() < 0.3 ? 1 : Math.random() < 0.7 ? 2 : 3;
        const next = Math.min(100, prev + step);

        if (next < 22) {
          setStatusText("INITIALIZING INFORMATICS CORE...");
        } else if (next < 45) {
          setStatusText("ESTABLISHING SECURE QUANTUM LINK...");
        } else if (next < 68) {
          setStatusText("CALIBRATING 6-AGENT DRONE SWARM...");
        } else if (next < 88) {
          setStatusText("SYNCHRONIZING 3D SHADER PIPELINE...");
        } else if (next < 100) {
          setStatusText("OPTIMIZING PERFORMANCE ERGONOMICS...");
        }

        return next;
      });
    }, 85);

    return () => clearInterval(interval);
  }, [onComplete, prefersReducedMotion]);

  const handleSkip = () => {
    setExiting(true);
    setTimeout(onComplete, 300);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between p-8 bg-[#030508] transition-opacity duration-700 ${
        exiting ? "opacity-0 pointer-events-none scale-105" : "opacity-100"
      }`}
    >
      {/* Background Lightning Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Top Protocol Status */}
      <div className="z-10 w-full max-w-5xl flex items-center justify-between text-xs font-mono text-[#747B8A]">
        <div className="flex items-center gap-2 text-[#00F0FF]">
          <Zap className="w-4 h-4 animate-pulse" />
          <span>CYBER_PROTOCOL // V3.8</span>
        </div>
        <button
          onClick={handleSkip}
          className="flex items-center gap-1.5 px-3 py-1 rounded border border-white/10 hover:border-[#00F0FF] text-[#E0F2FE] hover:text-[#00F0FF] transition-all cursor-pointer"
        >
          <span>Skip Intro</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Centerpiece Text & Cosmic Energy Burst */}
      <div className="z-10 text-center max-w-2xl space-y-6 my-auto">
        {/* Glowing electric badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#06142E] border border-[#00F0FF]/40 text-[#00F0FF] text-xs font-mono uppercase tracking-[0.25em] shadow-[0_0_20px_rgba(0,240,255,0.25)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping" />
          <span>CREATIVE DEVELOPER PORTFOLIO</span>
        </div>

        {/* Main Big Headline */}
        <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight uppercase leading-[0.98]">
          <span className="block">WELCOME TO</span>
          <span className="bg-gradient-to-r from-white via-[#00F0FF] to-[#38BDF8] bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(0,240,255,0.35)]">
            MY PORTFOLIO
          </span>
        </h1>

        <p className="text-sm sm:text-base text-[#94A3B8] font-mono tracking-wider max-w-md mx-auto">
          Reza Ikhtisam · Web Developer · S1 Teknik Informatika UTB
        </p>

        {/* Energy Charging Progress Bar */}
        <div className="w-64 sm:w-80 mx-auto space-y-2 pt-4">
          <div className="h-1.5 w-full bg-[#0A1020] rounded-full overflow-hidden border border-white/10">
            <div
              className="h-full bg-gradient-to-r from-[#00F0FF] to-[#38BDF8] rounded-full transition-all duration-100 shadow-[0_0_15px_#00F0FF]"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-[#747B8A]">
            <span className="text-[#00F0FF]">{statusText}</span>
            <span className="text-white font-bold">{progress}%</span>
          </div>
        </div>
      </div>

      {/* Bottom Secure Footnote */}
      <div className="z-10 text-xs font-mono text-[#747B8A] flex items-center gap-2">
        <ShieldCheck className="w-3.5 h-3.5 text-[#00F0FF]" />
        <span>INITIALIZING INTERACTIVE ENVIRONMENT</span>
      </div>
    </div>
  );
}
