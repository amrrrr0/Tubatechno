"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { logo } from "@/public/assets";

interface LaptopMockupShowcaseProps {
  src: string;
  alt: string;
  projectUrl?: string;
}

const LaptopMockupShowcase: React.FC<LaptopMockupShowcaseProps> = ({
  src,
  alt,
  projectUrl,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  // Auto-open shortly after mount so visitors immediately feel the motion,
  // while still letting them click anytime to close & re-open.
  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 450);
    return () => clearTimeout(timer);
  }, []);

  const displayHost = projectUrl
    ? projectUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : "tubatechno.web.id";

  return (
    <div className="w-full py-6 sm:py-10 select-none font-jakarta">
      {/* Top Interactive Hint Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
        <div className="flex items-center gap-3">
          <span
            className={`w-2 h-2 rounded-full transition-colors duration-500 ${
              isOpen ? "bg-[#00b4d8]" : "bg-[#141414]/30"
            }`}
          />
          <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.2em] text-[#141414]/60">
            {isOpen ? "Interactive Preview — Active" : "Click Laptop to Open"}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="text-[11.5px] sm:text-[12px] uppercase tracking-[0.18em] font-medium text-[#141414] border-b border-[#141414]/35 hover:border-[#0077b6] hover:text-[#0077b6] pb-0.5 transition-colors cursor-pointer"
          >
            {isOpen ? "Tutup Laptop" : "Buka Laptop"}
          </button>

          {projectUrl && isOpen && (
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11.5px] sm:text-[12px] uppercase tracking-[0.18em] font-medium text-[#0077b6] border-b border-[#0077b6]/40 hover:border-[#0077b6] pb-0.5 transition-colors"
            >
              Live ↗
            </a>
          )}
        </div>
      </div>

      {/* 3D Perspective Laptop Stage */}
      <div
        onClick={() => setIsOpen((v) => !v)}
        data-cursor={isOpen ? "Close" : "Open"}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsOpen((v) => !v);
          }
        }}
        aria-label={isOpen ? "Tutup animasi laptop" : "Buka animasi laptop untuk melihat website"}
        className="relative mx-auto w-full max-w-[920px] cursor-pointer outline-none"
        style={{ perspective: "1800px" }}
      >
        {/* Screen Lid (Rotates open/closed from bottom hinge) */}
        <div
          className="relative mx-auto w-[92%] sm:w-[88%] transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transformStyle: "preserve-3d",
            transformOrigin: "50% 100%",
            transform: isOpen
              ? "rotateX(0deg) translateY(0px)"
              : "rotateX(-78deg) translateY(18px)",
          }}
        >
          {/* FRONT FACE: Bezel + Browser Frame + Website Screenshot */}
          <div
            className="relative w-full aspect-[16/10] rounded-t-[14px] sm:rounded-t-[20px] p-[6px] sm:p-[10px] bg-gradient-to-b from-[#2b2d30] via-[#17181a] to-[#0f1011] border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* Camera notch dot */}
            <div className="absolute top-[2px] sm:top-[4px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#3a3d42]" />

            {/* Inner Display */}
            <div className="relative w-full h-full rounded-[8px] sm:rounded-[11px] overflow-hidden bg-[#0a0a0a] flex flex-col">
              {/* Minimalist Browser Address Bar */}
              <div className="h-[22px] sm:h-[28px] bg-[#1a1c1f] border-b border-white/10 px-2.5 sm:px-3.5 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#ff5f57]/90" />
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#febc2e]/90" />
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#28c840]/90" />
                </div>

                <div className="flex items-center gap-1.5 px-2.5 sm:px-4 py-0.5 rounded bg-black/40 text-[9px] sm:text-[10.5px] text-white/65 tracking-[0.02em] truncate max-w-[60%]">
                  <span className="text-[#00b4d8]">●</span>
                  <span className="truncate">{displayHost}</span>
                </div>

                <div className="w-8 sm:w-12" />
              </div>

              {/* Website Screenshot with Glow-in Transition */}
              <div className="relative flex-1 w-full overflow-hidden bg-[#0e1013]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={alt}
                  className={`w-full h-full object-cover object-top transition-all duration-[1000ms] ${
                    isOpen
                      ? "opacity-100 scale-100 brightness-100"
                      : "opacity-25 scale-[1.03] brightness-50"
                  }`}
                />
                {/* Subtle glass sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08] pointer-events-none" />
              </div>
            </div>
          </div>

          {/* BACK FACE (Visible briefly while closing — Aluminum Lid with TubaTechno Logo) */}
          <div
            className="absolute inset-0 rounded-t-[14px] sm:rounded-t-[20px] bg-gradient-to-br from-[#232528] via-[#17181b] to-[#111214] border border-white/10 flex flex-col items-center justify-center gap-3 shadow-2xl"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg) rotateZ(180deg)",
            }}
          >
            <Image
              src={logo}
              alt="TubaTechno"
              width={44}
              height={44}
              className="w-9 h-9 sm:w-11 sm:h-11 object-contain opacity-85"
            />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-white/45">
              TubaTechno
            </span>
          </div>
        </div>

        {/* Laptop Base / Aluminum Deck */}
        <div className="relative mx-auto w-full">
          {/* Hinge strip */}
          <div className="mx-auto w-[92%] sm:w-[88%] h-[4px] sm:h-[5px] bg-gradient-to-r from-[#1a1b1d] via-[#3d4045] to-[#1a1b1d]" />
          {/* Keyboard deck lip */}
          <div className="relative w-full h-[12px] sm:h-[18px] rounded-b-[10px] sm:rounded-b-[16px] bg-gradient-to-b from-[#cfd3d8] via-[#b4b9c0] to-[#878d96] shadow-[0_18px_36px_-10px_rgba(0,0,0,0.38)] flex justify-center">
            {/* Thumb notch */}
            <div className="w-16 sm:w-28 h-[4px] sm:h-[5px] rounded-b-full bg-gradient-to-b from-[#7a8088] to-[#989ea6]" />
          </div>
        </div>

        {/* Soft ground shadow */}
        <div
          className={`mx-auto h-5 sm:h-7 -mt-2 rounded-full bg-black/25 blur-xl transition-all duration-[1100ms] ${
            isOpen ? "w-[88%] opacity-45" : "w-[74%] opacity-60"
          }`}
        />

        {/* Caption Prompt When Closed */}
        <div
          className={`mt-3 text-center transition-all duration-500 ${
            isOpen ? "opacity-55" : "opacity-100"
          }`}
        >
          <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.2em] text-[#141414]/60">
            {isOpen
              ? "Klik laptop untuk menutup kembali"
              : "Klik untuk membuka laptop & menampilkan website"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default LaptopMockupShowcase;
