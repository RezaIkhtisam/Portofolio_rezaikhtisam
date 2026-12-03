"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface FollowerCursor {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  label: string;
  delayFactor: number;
  orbitDistance: number;
  orbitSpeed: number;
  trail: { x: number; y: number }[];
}

const FOLLOWER_COLORS = [
  "#00F0FF", // Electric Cyan
  "#38BDF8", // Ice Blue
  "#818CF8", // Cyber Indigo
  "#34D399", // Neon Emerald
  "#FBBF24", // Amber Gold
  "#F472B6", // Cyber Pink
];

const FOLLOWER_LABELS = [
  "Agent-01",
  "Agent-02",
  "Agent-03",
  "Agent-04",
  "Agent-05",
  "Agent-06",
];

export function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    // Check if device is touch-only
    const isTouchOnly = window.matchMedia("(pointer: coarse) and (hover: none)").matches;
    if (isTouchOnly) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    // Initial mouse coordinate at screen center
    let mouseX = width / 2;
    let mouseY = height / 2;
    let isMouseMoving = false;
    let isHoveringInteractive = false;
    let moveTimeout: ReturnType<typeof setTimeout> | undefined;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isMouseMoving = true;

      if (moveTimeout) clearTimeout(moveTimeout);
      moveTimeout = setTimeout(() => {
        isMouseMoving = false;
      }, 150);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      isHoveringInteractive = !!target.closest(
        'a, button, [role="button"], input, textarea, select, [data-swarm-target="true"], .swarm-target'
      );
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    // Initialize exactly 6 follower cursors around center
    const followers: FollowerCursor[] = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: mouseX + (Math.random() - 0.5) * 50,
      y: mouseY + (Math.random() - 0.5) * 50,
      vx: 0,
      vy: 0,
      color: FOLLOWER_COLORS[i],
      label: FOLLOWER_LABELS[i],
      // Staggered easing/spring delay: 1st cursor is closest/fastest, 6th is trailing
      delayFactor: 0.18 - i * 0.02,
      orbitDistance: 22 + i * 9,
      orbitSpeed: 0.035 + i * 0.008,
      trail: [],
    }));

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.035;
      ctx.clearRect(0, 0, width, height);

      // 1. Render Primary Mouse Center Dot
      ctx.save();
      ctx.beginPath();
      ctx.arc(mouseX, mouseY, isHoveringInteractive ? 7 : 4.5, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.shadowColor = "#00F0FF";
      ctx.shadowBlur = 14;
      ctx.fill();
      ctx.restore();

      // 2. Update and render the 6 follower cursors
      for (let i = 0; i < followers.length; i++) {
        const f = followers[i];

        // Orbital angle calculation
        const orbitAngle = time * (1.1 + i * 0.25) + (i * Math.PI) / 3;
        const currentOrbitDist = isHoveringInteractive
          ? f.orbitDistance * 1.6
          : isMouseMoving
          ? f.orbitDistance * 0.45
          : f.orbitDistance;

        const targetX = mouseX + Math.cos(orbitAngle) * currentOrbitDist;
        const targetY = mouseY + Math.sin(orbitAngle) * currentOrbitDist;

        // Spring / Easing toward target
        const dx = targetX - f.x;
        const dy = targetY - f.y;

        f.vx += dx * f.delayFactor;
        f.vy += dy * f.delayFactor;
        f.vx *= 0.76;
        f.vy *= 0.76;

        f.x += f.vx;
        f.y += f.vy;

        // Trail history
        f.trail.unshift({ x: f.x, y: f.y });
        if (f.trail.length > 10) {
          f.trail.pop();
        }

        // Draw light trail behind each follower
        if (f.trail.length > 2) {
          ctx.beginPath();
          ctx.moveTo(f.trail[0].x, f.trail[0].y);
          for (let t = 1; t < f.trail.length; t++) {
            ctx.lineTo(f.trail[t].x, f.trail[t].y);
          }
          ctx.strokeStyle = f.color;
          ctx.lineWidth = 1.6;
          ctx.globalAlpha = 0.4;
          ctx.stroke();
          ctx.globalAlpha = 1.0;
        }

        // Draw subtle beam to main mouse when hovering interactive element
        if (isHoveringInteractive) {
          ctx.beginPath();
          ctx.moveTo(mouseX, mouseY);
          ctx.lineTo(f.x, f.y);
          ctx.strokeStyle = f.color;
          ctx.lineWidth = 0.8;
          ctx.globalAlpha = 0.3;
          ctx.stroke();
          ctx.globalAlpha = 1.0;
        }

        // Draw Follower Cursor Arrow Pointer
        ctx.save();
        ctx.translate(f.x, f.y);

        // Pointing angle
        const pointAngle = Math.atan2(f.vy, f.vx) + Math.PI / 4;
        ctx.rotate(pointAngle);

        // Neon Glow
        ctx.shadowColor = f.color;
        ctx.shadowBlur = 10;

        // Arrow shape
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 15);
        ctx.lineTo(4, 11);
        ctx.lineTo(8, 17);
        ctx.lineTo(11, 15);
        ctx.lineTo(7, 9.5);
        ctx.lineTo(12, 9.5);
        ctx.closePath();

        ctx.fillStyle = f.color;
        ctx.fill();
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.restore();

        // Draw Mini Agent Label Badge
        ctx.save();
        ctx.font = "bold 9px monospace";
        ctx.fillStyle = "rgba(3, 5, 8, 0.9)";
        ctx.fillRect(f.x + 13, f.y + 2, 48, 14);
        ctx.strokeStyle = f.color;
        ctx.lineWidth = 0.8;
        ctx.strokeRect(f.x + 13, f.y + 2, 48, 14);

        ctx.fillStyle = f.color;
        ctx.fillText(f.label, f.x + 16, f.y + 12);
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      if (moveTimeout) clearTimeout(moveTimeout);
      cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999] w-full h-full"
      style={{ touchAction: "none" }}
    />
  );
}
