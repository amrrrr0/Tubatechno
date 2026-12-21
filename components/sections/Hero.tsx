"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { FleavaHeroCanvas } from "./FleavaHeroCanvas";

interface Slide {
  num: string;
  eyebrow: string;
  titleLines: string[];
  href: string;
  cursor: string;
  accent: string;
  bgGradient: string;
  useCanvas?: boolean;
  caption?: string;
}

const slides: Slide[] = [
  {
    num: "/ 01",
    eyebrow: "/ Digital Studio",
    titleLines: ["Elevating Brands through", "Digital Innovation."],
    href: "/#intro",
    cursor: "Explore",
    accent: "#e2e2e2",
    bgGradient: "radial-gradient(circle at 65% 45%, #071929 0%, #0a0a0a 58%, #050505 100%)",
    useCanvas: true,
    caption: "Software Engineering & Creative Digital Studio — Surakarta",
  },
  {
    num: "/ 02",
    eyebrow: "/ Work — Web & Sistem Kustom",
    titleLines: ["Enterprise Architecture", "Built with Precision."],
    href: "/#expertise",
    cursor: "View",
    accent: "#dff3ff",
    bgGradient: "radial-gradient(circle at 70% 40%, #0d2f49 0%, #081520 55%, #05090d 100%)",
    caption: "100% Full Source Code Ownership & High-Concurrency Backend",
  },
  {
    num: "/ 03",
    eyebrow: "/ Work — SaaS & Sewa Web",
    titleLines: ["Ready-to-Launch Digital", "Platforms for Growth."],
    href: "/pricing",
    cursor: "Pricing",
    accent: "#d6f2ee",
    bgGradient: "radial-gradient(circle at 68% 50%, #0b3332 0%, #071a1a 55%, #040b0b 100%)",
    caption: "Managed Hosting, Security Updates & Instant Deployment",
  },
  {
    num: "/ 04",
    eyebrow: "/ Work — Mobile Apps",
    titleLines: ["Seamless iOS & Android", "Product Experiences."],
    href: "/#expertise",
    cursor: "View",
    accent: "#dce8ff",
    bgGradient: "radial-gradient(circle at 65% 42%, #13254a 0%, #091224 55%, #05080f 100%)",
    caption: "Flutter & Native Mobile Interfaces Engineered for Speed",
  },
  {
    num: "/ 05",
    eyebrow: "/ Work — AI & IoT Systems",
    titleLines: ["Intelligent Automation", "Driven by Real Data."],
    href: "/news",
    cursor: "Journal",
    accent: "#d5eef7",
    bgGradient: "radial-gradient(circle at 60% 48%, #0e2e3d 0%, #08171f 55%, #040a0d 100%)",
    caption: "Smart Dashboards, Telemetry & Applied Machine Learning",
  },
];

const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [progressKey, setProgressKey] = useState(0);

  const goTo = useCallback((idx: number) => {
    const nextIdx = (idx + slides.length) % slides.length;
    setCurrent(nextIdx);
    setProgressKey((k) => k + 1);
  }, []);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
      setProgressKey((k) => k + 1);
    }, 7500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const active = slides[current];

  return (
    <section
      id="home"
      className="relative w-full min-h-[540px] h-[100svh] sm:min-h-[640px] overflow-hidden bg-[#0a0a0a] text-[#e7e4de] font-jakarta"
    >
      {/* Background Slides (Smooth Crossfade + Subtle Zoom like Fleava) */}
      {slides.map((slide, idx) => {
        const isCurrent = idx === current;
        return (
          <div
            key={slide.num}
            className="absolute inset-0 transition-opacity duration-1000 ease-out"
            style={{
              opacity: isCurrent ? 1 : 0,
              pointerEvents: isCurrent ? "auto" : "none",
              background: slide.bgGradient,
            }}
          >
            {/* Interactive 3D Blob Canvas on Slide 1 + Subtle Atmospheric Layer on Others */}
            {slide.useCanvas ? (
              <FleavaHeroCanvas variant="hero" />
            ) : (
              <div
                className="absolute inset-0 transition-transform duration-[6000ms] ease-out"
                style={{
                  transform: isCurrent ? "scale(1)" : "scale(1.08)",
                }}
              >
                <div
                  className="absolute right-[8%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[130px] opacity-40"
                  style={{ backgroundColor: slide.accent }}
                />
                {/* Minimal Editorial Index Watermark */}
                <span className="absolute right-6 sm:right-14 bottom-20 text-[clamp(8rem,22vw,18rem)] font-extralight tracking-[-0.06em] text-white/[0.035] select-none leading-none">
                  0{idx + 1}
                </span>
              </div>
            )}
          </div>
        );
      })}

      {/* Subtle Bottom & Left Readability Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-[#0a0a0a]/45 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/65 via-transparent to-transparent pointer-events-none" />

      {/* Foreground Slide Content */}
      <div className="relative z-10 w-full h-full px-5 sm:px-10 lg:px-16 pt-20 sm:pt-28 pb-7 sm:pb-9 flex flex-col justify-between">
        {/* Top spacer for balanced vertical placement */}
        <div />

        {/* Main Caption (Exact Fleava Editorial Hierarchy) */}
        <div className="max-w-4xl my-auto pr-2">
          <div
            className="text-[11px] sm:text-[13px] font-normal tracking-[0.18em] uppercase mb-3.5 sm:mb-5 transition-colors duration-700"
            style={{ color: active.accent }}
          >
            {active.num}
          </div>

          <Link
            href={active.href}
            data-cursor={active.cursor}
            className="block group"
          >
            <p
              className="text-[11px] sm:text-[13px] uppercase tracking-[0.2em] sm:tracking-[0.22em] mb-3 sm:mb-4 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
              style={{ color: active.accent }}
            >
              {active.eyebrow}
            </p>
            <h1
              key={current}
              className="text-[clamp(1.9rem,6vw,5.15rem)] font-light tracking-[-0.035em] leading-[1.08] sm:leading-[1.06] text-white transition-all duration-700 animate-[fleavaFadeUp_0.8s_cubic-bezier(0.22,1,0.36,1)] break-words"
            >
              {active.titleLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>
          </Link>

          {active.caption && (
            <p className="mt-4 sm:mt-6 text-[13px] sm:text-[15px] text-white/55 font-light max-w-md tracking-[0.01em] leading-relaxed">
              {active.caption}
            </p>
          )}
        </div>

        {/* Bottom Controls: Prev / Next + Scroll Down (Exact Fleava Footer Strip) */}
        <div className="w-full flex items-end justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4 text-[11px] sm:text-[12px] uppercase tracking-[0.18em] sm:tracking-[0.2em] font-medium text-white/80">
            <button
              type="button"
              onClick={prev}
              className="hover:text-white transition-colors cursor-pointer py-2 pr-1"
            >
              Prev
            </button>
            <span className="text-white/30">/</span>
            <button
              type="button"
              onClick={next}
              className="hover:text-white transition-colors cursor-pointer py-2 pl-1"
            >
              Next
            </button>

            {/* Thin Autoplay Progress Line */}
            <div className="hidden sm:block w-24 h-[1px] bg-white/15 ml-4 overflow-hidden relative">
              <div
                key={progressKey}
                className="h-full bg-[#00b4d8] origin-left animate-[fleavaProgress_7.5s_linear_forwards]"
              />
            </div>
          </div>

          <a
            href="#intro"
            className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-white/60 hover:text-white transition-colors flex items-center gap-1.5 sm:gap-2 py-2 whitespace-nowrap"
          >
            <span>Scroll Down</span>
            <span className="inline-block animate-bounce">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
