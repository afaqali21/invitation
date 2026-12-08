"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface GoldenParticlesProps {
  density?: number;
  variant?: "ivory" | "emerald";
}

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  pulseSpeed: number;
  phase: number;
  isStar: boolean;
}

/**
 * 60fps HTML5 Canvas golden dust, glowing bokeh, and subtle twinkling star-sparkles.
 */
export default function GoldenParticles({
  density = 36,
  variant = "ivory",
}: GoldenParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const particles: Particle[] = Array.from({ length: density }, (_, i) => ({
      x: Math.random() * (width || 450),
      y: Math.random() * (height || 800),
      r: 0.9 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.15 - Math.random() * 0.35,
      alpha: 0.2 + Math.random() * 0.55,
      pulseSpeed: 0.012 + Math.random() * 0.02,
      phase: Math.random() * Math.PI * 2,
      isStar: i % 5 === 0,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.pulseSpeed;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const twinkle = 0.45 + 0.55 * Math.sin(p.phase);
        const currentAlpha = p.alpha * twinkle;

        const baseRgb = variant === "emerald" ? "245, 218, 145" : "205, 155, 58";
        const coreRgb = variant === "emerald" ? "255, 248, 220" : "255, 244, 200";

        // Soft glowing aura
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.6);
        grad.addColorStop(0, `rgba(${coreRgb}, ${currentAlpha})`);
        grad.addColorStop(0.45, `rgba(${baseRgb}, ${currentAlpha * 0.55})`);
        grad.addColorStop(1, `rgba(${baseRgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.6, 0, Math.PI * 2);
        ctx.fill();

        if (p.isStar && twinkle > 0.72) {
          ctx.strokeStyle = `rgba(${coreRgb}, ${currentAlpha * 0.85})`;
          ctx.lineWidth = 0.7;
          const arm = p.r * 2.6;
          ctx.beginPath();
          ctx.moveTo(p.x - arm, p.y);
          ctx.lineTo(p.x + arm, p.y);
          ctx.moveTo(p.x, p.y - arm);
          ctx.lineTo(p.x, p.y + arm);
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, [density, variant, shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
      aria-hidden="true"
    />
  );
}
