"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface Star {
  x: number;
  y: number;
  z: number;
  size: number;
  alpha: number;
  baseAlpha: number;
  twinkleSpeed: number;
  color: string;
}

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
    };

    window.addEventListener("resize", handleResize);

    // Cosmic star colors: pure white, electric cyan, pale ice blue, faint purple
    const starColors = ["#FFFFFF", "#00F0FF", "#38BDF8", "#E0F2FE", "#818CF8"];
    let stars: Star[] = [];

    const numStars = window.innerWidth < 768 ? 90 : 180;

    const initStars = () => {
      stars = [];
      for (let i = 0; i < numStars; i++) {
        const baseAlpha = 0.2 + Math.random() * 0.7;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z: 0.2 + Math.random() * 0.8,
          size: Math.random() * 1.8 + 0.5,
          alpha: baseAlpha,
          baseAlpha,
          twinkleSpeed: 0.015 + Math.random() * 0.03,
          color: starColors[Math.floor(Math.random() * starColors.length)],
        });
      }
    };

    initStars();

    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let time = 0;

    const render = () => {
      time += 0.02;

      // Parallax smooth interpolation
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const parallaxOffsetX = ((mouseX - width / 2) / width) * 20;
      const parallaxOffsetY = ((mouseY - height / 2) / height) * 20;

      ctx.clearRect(0, 0, width, height);

      // Render stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        // Twinkle effect
        s.alpha =
          s.baseAlpha + Math.sin(time * s.twinkleSpeed * 100 + i) * 0.25;
        if (s.alpha < 0.1) s.alpha = 0.1;
        if (s.alpha > 1) s.alpha = 1;

        // Slow cosmic drift
        if (!prefersReducedMotion) {
          s.y -= 0.15 * s.z;
          if (s.y < 0) s.y = height;
        }

        const renderX = s.x - parallaxOffsetX * s.z;
        const renderY = s.y - parallaxOffsetY * s.z;

        ctx.beginPath();
        ctx.arc(renderX, renderY, s.size * s.z, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.alpha;
        ctx.fill();

        // Extra soft glow for brighter, larger stars
        if (s.size > 1.6 && s.alpha > 0.6) {
          ctx.beginPath();
          ctx.arc(renderX, renderY, s.size * s.z * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = s.color;
          ctx.globalAlpha = s.alpha * 0.2;
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#030508]">
      {/* Deep Cosmic Gradient Underlay */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 50% 20%, rgba(6, 24, 60, 0.55) 0%, transparent 60%),
            radial-gradient(circle at 85% 60%, rgba(0, 240, 255, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 15% 80%, rgba(56, 189, 248, 0.06) 0%, transparent 50%),
            linear-gradient(180deg, #030508 0%, #050B18 50%, #030508 100%)
          `,
        }}
      />

      {/* Starfield Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Subtle Space Vignette */}
      <div className="absolute inset-0 bg-radial-vignette opacity-50 pointer-events-none" />
    </div>
  );
}
