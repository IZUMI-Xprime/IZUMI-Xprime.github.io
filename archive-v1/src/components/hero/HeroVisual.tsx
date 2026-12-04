"use client";

import { useEffect, useRef } from "react";

/** Lightweight engineering visual: coordinate axes + particle network + sweep. */
export function HeroVisual() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    interface P { x: number; y: number; vx: number; vy: number; r: number }
    let pts: P[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(90, Math.floor((w * h) / 14000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6,
      }));
    };
    resize();
    window.addEventListener("resize", resize);

    let t = 0;
    const draw = () => {
      t += 0.008;
      ctx.clearRect(0, 0, w, h);

      // faint axes
      ctx.strokeStyle = "rgba(148,163,184,0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(w / 2, 0);
      ctx.lineTo(w / 2, h);
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      // rotating dashed rings (coordinate-system feel)
      const cx = w / 2;
      const cy = h / 2;
      for (let i = 0; i < 3; i++) {
        const R = 70 + i * 62;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * (0.12 + i * 0.05) * (i % 2 === 0 ? 1 : -1));
        ctx.setLineDash([6, 10]);
        ctx.strokeStyle = i === 0 ? "rgba(56,225,255,0.35)" : "rgba(148,163,184,0.16)";
        ctx.beginPath();
        ctx.arc(0, 0, R, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // sweep
      const sx = cx + Math.cos(t * 1.4) * 190;
      const sy = cy + Math.sin(t * 1.4) * 190;
      const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, 120);
      grad.addColorStop(0, "rgba(56,225,255,0.14)");
      grad.addColorStop(1, "rgba(56,225,255,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // particles + links
      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i];
          const b = pts[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < 130) {
            ctx.strokeStyle = `rgba(56,225,255,${(1 - d / 130) * 0.22})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      for (const p of pts) {
        ctx.fillStyle = "rgba(56,225,255,0.7)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // sweep node
      ctx.fillStyle = "#38e1ff";
      ctx.beginPath();
      ctx.arc(sx, sy, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(56,225,255,0.5)";
      ctx.beginPath();
      ctx.arc(sx, sy, 10, 0, Math.PI * 2);
      ctx.stroke();

      raf = requestAnimationFrame(draw);
    };
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mq.matches) {
      raf = requestAnimationFrame(draw);
    } else {
      // Render one static frame so reduced-motion users still see the schematic.
      t = 0.6;
      draw();
      cancelAnimationFrame(raf);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full opacity-90"
    />
  );
}
