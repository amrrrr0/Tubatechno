"use client";

import React, { useEffect, useRef } from "react";

export const FleavaHeroCanvas: React.FC<{ variant?: "hero" | "footer" }> = ({ variant = "hero" }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    let rotX = 0.25;
    let rotY = -0.35;
    let targetRotX = 0.25;
    let targetRotY = -0.35;
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0, active: false };

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = Math.max(1, width * dpr);
      canvas.height = Math.max(1, height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const numRings = variant === "hero" ? 18 : 10;
    const steps = 140;
    const fov = 560;

    const project = (x: number, y: number, z: number, cx: number, cy: number) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY + z * sinY;
      const z1 = -x * sinY + z * cosY;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const dist = fov + z2;
      if (dist <= 20) return null;
      const scale = fov / dist;
      return { px: x1 * scale + cx, py: y2 * scale + cy, scale, z: z2 };
    };

    const render = (ts: number) => {
      const t = ts * 0.00075;
      rotX += (targetRotX - rotX) * 0.045;
      rotY += (targetRotY - rotY) * 0.045;
      targetRotY += variant === "hero" ? 0.0018 : 0.001;

      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const cx = variant === "hero" ? (width > 1024 ? width * 0.62 : width * 0.5) : width * 0.5;
      const cy = variant === "hero" ? height * 0.5 : height * 0.48;

      // Ambient dark sculptural glow (subtle brand blue-teal rim matching uploaded TT logo)
      const g1 = ctx.createRadialGradient(cx, cy, 20, cx, cy, Math.max(width, height) * 0.55);
      if (variant === "hero") {
        g1.addColorStop(0, "rgba(0, 150, 199, 0.22)");
        g1.addColorStop(0.32, "rgba(18, 92, 170, 0.12)");
        g1.addColorStop(0.65, "rgba(10, 10, 10, 0.05)");
        g1.addColorStop(1, "rgba(10, 10, 10, 0)");
      } else {
        g1.addColorStop(0, "rgba(0, 180, 216, 0.14)");
        g1.addColorStop(0.45, "rgba(10, 60, 120, 0.06)");
        g1.addColorStop(1, "rgba(10, 10, 10, 0)");
      }
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const baseR =
        variant === "hero"
          ? Math.min(width * 0.26, height * 0.36)
          : Math.min(width * 0.28, height * 0.42);
      const tubeR = baseR * 0.52;

      for (let r = 0; r < numRings; r++) {
        const frac = r / Math.max(1, numRings - 1);
        const offset = (frac - 0.5) * tubeR * 0.95;
        const phase = frac * Math.PI * 0.45;

        ctx.beginPath();
        let started = false;

        for (let i = 0; i <= steps; i++) {
          const u = (i / steps) * Math.PI * 2;
          const wobble =
            Math.sin(u * 3 + t * 2.1 + phase) * (baseR * 0.14) +
            Math.cos(u * 5 - t * 1.4) * (baseR * 0.05);
          const twist = u * 2.0 + t * 1.3 + phase;
          const rad = baseR + wobble;
          const localTube = tubeR * 0.72 + offset;

          let x = (rad + localTube * Math.cos(twist)) * Math.cos(u);
          let y = (rad + localTube * Math.cos(twist)) * Math.sin(u);
          let z = localTube * Math.sin(twist) + Math.sin(u * 2 - t * 1.6) * (baseR * 0.18);

          if (mouse.active) {
            const dx = x - (mouse.x - cx) * 0.65;
            const dy = y - (mouse.y - cy) * 0.65;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 260) {
              z += Math.exp(-dist / 110) * Math.sin(dist * 0.04 - t * 3.5) * 48;
            }
          }

          const p = project(x, y, z, cx, cy);
          if (!p) continue;
          if (!started) {
            ctx.moveTo(p.px, p.py);
            started = true;
          } else {
            ctx.lineTo(p.px, p.py);
          }
        }

        ctx.closePath();

        // Fleava monochrome silver-white blended with subtle blue-teal signature
        const centerWeight = 1 - Math.abs(frac - 0.5) * 2;
        if (r % 3 === 0) {
          ctx.strokeStyle = `rgba(0, 180, 216, ${0.14 + centerWeight * 0.34})`;
        } else if (r % 3 === 1) {
          ctx.strokeStyle = `rgba(215, 232, 245, ${0.10 + centerWeight * 0.24})`;
        } else {
          ctx.strokeStyle = `rgba(18, 120, 220, ${0.10 + centerWeight * 0.24})`;
        }
        ctx.lineWidth = r === Math.floor(numRings / 2) ? 1.5 : 0.9;
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.active = true;
      const nx = (mouse.targetX / Math.max(1, width) - 0.5) * 2;
      const ny = (mouse.targetY / Math.max(1, height) - 0.5) * 2;
      targetRotY = -0.35 + nx * 0.28;
      targetRotX = 0.25 + ny * 0.22;
    };

    const onLeave = () => {
      mouse.active = false;
      targetRotX = 0.25;
      targetRotY = -0.35;
    };

    container.addEventListener("mousemove", onMove, { passive: true });
    container.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("mousemove", onMove);
      container.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(animId);
    };
  }, [variant]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};

export default FleavaHeroCanvas;
