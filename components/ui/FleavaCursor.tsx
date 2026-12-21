"use client";

import React, { useEffect, useState } from "react";

export const FleavaCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const el = (e.target as HTMLElement)?.closest("[data-cursor]") as HTMLElement | null;
      if (el) {
        setLabel(el.getAttribute("data-cursor") || "");
        setActive(true);
      } else {
        const interactive = (e.target as HTMLElement)?.closest("a, button");
        setLabel("");
        setActive(Boolean(interactive));
      }
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      setPos({ x: currentX, y: currentY });
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed top-0 left-0 z-[9999] pointer-events-none hidden md:flex items-center justify-center transition-[width,height,background-color,border-color,opacity] duration-200 ease-out rounded-full"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        width: label ? 84 : active ? 46 : 14,
        height: label ? 84 : active ? 46 : 14,
        backgroundColor: label
          ? "rgba(255, 255, 255, 0.96)"
          : active
          ? "rgba(0, 180, 216, 0.16)"
          : "rgba(255, 255, 255, 0.85)",
        border: label
          ? "1px solid rgba(255,255,255,0.9)"
          : active
          ? "1px solid rgba(0, 180, 216, 0.7)"
          : "1px solid rgba(255,255,255,0.4)",
        mixBlendMode: label ? "normal" : "difference",
      }}
    >
      {label && (
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0a0a0a]">
          {label}
        </span>
      )}
    </div>
  );
};

export default FleavaCursor;
