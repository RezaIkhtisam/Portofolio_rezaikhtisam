"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface TrailPoint {
  x: number;
  y: number;
  alpha: number;
}

interface VirtualCursor {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  role: "follower" | "explorer" | "inspector";
  color: string;
  name: string;
  showName: boolean;
  angle: number;
  speed: number;
  trail: TrailPoint[];
  maxTrail: number;
  stateTimer: number;
  isInspecting: boolean;
  inspectTargetName?: string;
  inspectPulse: number;
}

const AGENT_NAMES = [
  "Agent-01",
  "Vision-AI",
  "Neural-X",
  "Optimizer",
  "Dev-Bot",
  "Crawler",
  "Synthesizer",
  "Logic-Core",
  "Sentinel",
  "Quantum-4",
  "Prompt-AI",
  "Data-Forge",
  "Algorithm-9",
  "Nexus-8",
  "Cyber-Mind",
  "Vector-Bot",
  "Code-Pulse",
  "Kernel-7",
  "Echo-AI",
  "Chrono-Bot",
];

const CURSOR_COLORS = [
  "#00F0FF", // Electric Cyan
  "#38BDF8", // Ice Blue
  "#818CF8", // Cyber Indigo
  "#E0F2FE", // Soft Starlight
  "#34D399", // Neon Emerald
  "#FBBF24", // Amber Energy
  "#F472B6", // Cyber Pink
];

export function CursorSwarm() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || prefersReducedMotion) return;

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

    // Track user mouse
    let realMouseX = width / 2;
    let realMouseY = height / 2;
    let mouseActive = false;

    const handleMouseMove = (e: MouseEvent) => {
      realMouseX = e.clientX;
      realMouseY = e.clientY;
      mouseActive = true;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Find interactive DOM targets on page
    const getInteractiveTargets = (): { x: number; y: number; label: string }[] => {
      const targets: { x: number; y: number; label: string }[] = [];
      const elements = document.querySelectorAll(
        "button, a, [data-swarm-target='true'], .swarm-target, h1, h2, .project-card, .skill-card"
      );

      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        // Check if element is currently in or near viewport
        if (
          rect.top >= -100 &&
          rect.bottom <= height + 100 &&
          rect.width > 0 &&
          rect.height > 0
        ) {
          targets.push({
            x: rect.left + rect.width * (0.2 + Math.random() * 0.6),
            y: rect.top + rect.height * (0.2 + Math.random() * 0.6),
            label: el.textContent?.trim().slice(0, 14) || "Module",
          });
        }
      });

      return targets;
    };

    // Determine cursor count based on screen width
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    const cursorCount = isMobile ? 16 : isTablet ? 32 : 46;

    // Initialize virtual cursors
    const cursors: VirtualCursor[] = [];

    for (let i = 0; i < cursorCount; i++) {
      let role: "follower" | "explorer" | "inspector" = "explorer";
      if (i < 8) role = "follower";
      else if (i < 24) role = "inspector";

      const color = CURSOR_COLORS[i % CURSOR_COLORS.length];
      const name = AGENT_NAMES[i % AGENT_NAMES.length];

      cursors.push({
        id: i,
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        targetX: Math.random() * width,
        targetY: Math.random() * height,
        role,
        color,
        name,
        showName: i < 18, // Show label on front subset of cursors for aesthetic cleanliness
        angle: 0,
        speed: 1.5 + Math.random() * 2.2,
        trail: [],
        maxTrail: isMobile ? 6 : 12,
        stateTimer: Math.random() * 120,
        isInspecting: false,
        inspectPulse: 0,
      });
    }

    let animationFrameId: number;
    let frame = 0;
    let interactiveTargets: { x: number; y: number; label: string }[] = [];

    const loop = () => {
      frame++;

      // Refresh target DOM elements every 90 frames (~1.5s)
      if (frame % 90 === 0) {
        interactiveTargets = getInteractiveTargets();
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < cursors.length; i++) {
        const c = cursors[i];

        // 1. Behavior update based on role
        if (c.role === "follower") {
          // Follow user's real mouse with staggered spring lag & slight orbital jitter
          const delayFactor = 0.03 + (i % 6) * 0.012;
          const orbitAngle = frame * 0.03 + i * (Math.PI / 4);
          const orbitRadius = 25 + (i * 9);
          const destX = (mouseActive ? realMouseX : width / 2) + Math.cos(orbitAngle) * orbitRadius;
          const destY = (mouseActive ? realMouseY : height / 2) + Math.sin(orbitAngle) * orbitRadius;

          c.targetX = destX;
          c.targetY = destY;

          c.vx += (c.targetX - c.x) * delayFactor;
          c.vy += (c.targetY - c.y) * delayFactor;
          c.vx *= 0.88;
          c.vy *= 0.88;

          c.x += c.vx;
          c.y += c.vy;
        } else if (c.role === "inspector") {
          // Seek out interactive buttons, links, project cards
          c.stateTimer--;

          if (c.stateTimer <= 0) {
            c.stateTimer = 180 + Math.random() * 240; // 3 to 7 seconds per cycle
            if (interactiveTargets.length > 0) {
              const picked =
                interactiveTargets[
                  Math.floor(Math.random() * interactiveTargets.length)
                ];
              c.targetX = picked.x;
              c.targetY = picked.y;
              c.inspectTargetName = picked.label;
              c.isInspecting = false;
            } else {
              c.targetX = Math.random() * width;
              c.targetY = Math.random() * height;
            }
          }

          const dx = c.targetX - c.x;
          const dy = c.targetY - c.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist > 8) {
            c.vx = (dx / dist) * c.speed * 1.8;
            c.vy = (dy / dist) * c.speed * 1.8;
            c.isInspecting = false;
          } else {
            // Hovering at target, simulate micro-inspection
            c.isInspecting = true;
            c.inspectPulse = (c.inspectPulse + 0.08) % (Math.PI * 2);
            c.vx *= 0.5;
            c.vy *= 0.5;
          }

          c.x += c.vx;
          c.y += c.vy;
        } else {
          // Explorer: Autonomous wandering with smooth curves
          c.stateTimer--;
          if (c.stateTimer <= 0) {
            c.stateTimer = 120 + Math.random() * 180;
            c.targetX = Math.random() * width;
            c.targetY = Math.random() * height;
          }

          const dx = c.targetX - c.x;
          const dy = c.targetY - c.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist > 15) {
            c.vx += (dx / dist) * 0.12;
            c.vy += (dy / dist) * 0.12;
          } else {
            c.vx += (Math.random() - 0.5) * 0.3;
            c.vy += (Math.random() - 0.5) * 0.3;
          }

          // Damping & speed cap
          const currentSpeed = Math.sqrt(c.vx * c.vx + c.vy * c.vy);
          if (currentSpeed > c.speed) {
            c.vx = (c.vx / currentSpeed) * c.speed;
            c.vy = (c.vy / currentSpeed) * c.speed;
          }

          c.x += c.vx;
          c.y += c.vy;

          // Screen edge bounce
          if (c.x < 10) { c.x = 10; c.vx *= -1; }
          if (c.x > width - 10) { c.x = width - 10; c.vx *= -1; }
          if (c.y < 10) { c.y = 10; c.vy *= -1; }
          if (c.y > height - 10) { c.y = height - 10; c.vy *= -1; }
        }

        // Angle calculation for cursor orientation
        if (Math.abs(c.vx) > 0.05 || Math.abs(c.vy) > 0.05) {
          c.angle = Math.atan2(c.vy, c.vx) + Math.PI / 4;
        }

        // Update trail points
        c.trail.unshift({ x: c.x, y: c.y, alpha: 1.0 });
        if (c.trail.length > c.maxTrail) {
          c.trail.pop();
        }

        // 2. Render Light Trail
        if (c.trail.length > 2) {
          ctx.beginPath();
          ctx.moveTo(c.trail[0].x, c.trail[0].y);
          for (let t = 1; t < c.trail.length; t++) {
            ctx.lineTo(c.trail[t].x, c.trail[t].y);
          }
          ctx.strokeStyle = c.color;
          ctx.lineWidth = 1.2;
          ctx.globalAlpha = 0.28;
          ctx.stroke();
          ctx.globalAlpha = 1.0;
        }

        // 3. Render Inspection Ring / Pulse when hovering an element
        if (c.isInspecting) {
          const pulseRadius = 14 + Math.sin(c.inspectPulse) * 6;
          ctx.beginPath();
          ctx.arc(c.x, c.y, pulseRadius, 0, Math.PI * 2);
          ctx.strokeStyle = c.color;
          ctx.lineWidth = 1;
          ctx.globalAlpha = 0.5 + Math.sin(c.inspectPulse) * 0.4;
          ctx.stroke();
          ctx.globalAlpha = 1.0;
        }

        // 4. Render Virtual Cursor Pointer (Futuristic SVG-styled arrow)
        ctx.save();
        ctx.translate(c.x, c.y);

        // Subtle glow halo behind cursor
        ctx.beginPath();
        ctx.arc(0, 0, 7, 0, Math.PI * 2);
        ctx.fillStyle = c.color;
        ctx.globalAlpha = 0.25;
        ctx.fill();
        ctx.globalAlpha = 1.0;

        // Draw Arrowhead
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 14);
        ctx.lineTo(4, 11);
        ctx.lineTo(8, 17);
        ctx.lineTo(11, 15);
        ctx.lineTo(7, 9);
        ctx.lineTo(12, 9);
        ctx.closePath();

        ctx.fillStyle = c.color;
        ctx.fill();
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // 5. Render Agent Name Tag Label
        if (c.showName) {
          ctx.font = "9px monospace";
          const label = c.isInspecting && c.inspectTargetName
            ? `${c.name} [Target]`
            : c.name;
          const textWidth = ctx.measureText(label).width;

          ctx.fillStyle = "rgba(4, 9, 20, 0.88)";
          ctx.fillRect(14, 2, textWidth + 8, 14);

          ctx.strokeStyle = c.color;
          ctx.lineWidth = 0.6;
          ctx.strokeRect(14, 2, textWidth + 8, 14);

          ctx.fillStyle = c.color;
          ctx.fillText(label, 18, 12);
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mounted, prefersReducedMotion]);

  if (!mounted || prefersReducedMotion) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30 w-full h-full"
      style={{ touchAction: "none" }}
    />
  );
}
