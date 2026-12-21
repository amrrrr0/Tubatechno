"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { logo } from "@/public/assets";

const primaryMenu = [
  { label: "Home", href: "/", count: "" },
  { label: "Works", href: "/#works", count: "06" },
  { label: "Journal", href: "/news", count: "06" },
  { label: "Expertise", href: "/#expertise", count: "06" },
  { label: "Pricing", href: "/pricing", count: "" },
];

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const handleNavClick = () => setOpen(false);

  return (
    <>
      {/* Logo Floating (Crisp Original Blue-Teal Colors, No Bar) */}
      <Link
        href="/"
        onClick={handleNavClick}
        data-cursor=""
        className="fixed top-0 left-4 sm:left-10 lg:left-16 h-[64px] sm:h-[88px] z-[1001] flex items-center group select-none"
      >
        <Image
          src={logo}
          alt="TubaTechno"
          width={36}
          height={36}
          priority
          className="w-7 h-7 sm:w-9 sm:h-9 object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      {/* Wordmark Floating with Auto-Contrast Blend (No Bar) */}
      <Link
        href="/"
        onClick={handleNavClick}
        data-cursor=""
        className="fixed top-0 left-[52px] sm:left-[88px] lg:left-[112px] h-[64px] sm:h-[88px] z-[1001] flex items-center text-white mix-blend-difference select-none font-jakarta max-w-[52vw]"
      >
        <span className="font-semibold tracking-[-0.02em] text-[15px] sm:text-[19px] truncate">
          TubaTechno
        </span>
      </Link>

      {/* Fleava Two-Line Menu Trigger Floating with Auto-Contrast Blend (No Bar) */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Tutup Menu" : "Buka Menu"}
        className="fixed top-0 right-4 sm:right-10 lg:right-16 h-[64px] sm:h-[88px] z-[1001] flex items-center gap-2.5 sm:gap-3.5 text-white cursor-pointer group select-none mix-blend-difference font-jakarta"
      >
        <div className="flex flex-col items-end justify-center gap-[5px] sm:gap-[6px] w-6 sm:w-7">
          <span
            className={`block h-[1.5px] bg-white transition-all duration-300 origin-center ${
              open ? "w-5 sm:w-6 rotate-45 translate-y-[3.25px] sm:translate-y-[3.75px]" : "w-6 sm:w-7 group-hover:w-5"
            }`}
          />
          <span
            className={`block h-[1.5px] bg-white transition-all duration-300 origin-center ${
              open ? "w-5 sm:w-6 -rotate-45 -translate-y-[3.25px] sm:-translate-y-[3.75px]" : "w-4 group-hover:w-7"
            }`}
          />
        </div>
        <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.18em] sm:tracking-[0.2em] font-medium">
          {open ? "Close" : "Menu"}
        </span>
      </button>

      {/* Full-Screen Fleava Dark Overlay Menu */}
      <div
        className={`fixed inset-0 z-[999] bg-[#0b0b0b] text-[#e7e4de] transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Subtle Ambient Glow matching Logo */}
        <div className="absolute -bottom-40 -right-40 w-[620px] h-[620px] rounded-full bg-[#0077b6]/15 blur-[160px] pointer-events-none" />
        <div className="absolute top-1/4 -left-40 w-[420px] h-[420px] rounded-full bg-[#00b4d8]/10 blur-[140px] pointer-events-none" />

        <div className="relative z-10 w-full h-[100dvh] px-5 sm:px-10 lg:px-16 pt-24 sm:pt-28 pb-8 sm:pb-10 flex flex-col justify-between overflow-y-auto font-jakarta">
          {/* Giant Primary Menu Links */}
          <nav className="my-auto">
            <ol className="flex flex-col gap-1 sm:gap-2 group/menu">
              {primaryMenu.map((item, idx) => (
                <li
                  key={item.label}
                  className="transition-all duration-500"
                  style={{
                    transitionDelay: open ? `${100 + idx * 55}ms` : "0ms",
                    transform: open ? "translateY(0)" : "translateY(28px)",
                    opacity: open ? 1 : 0,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={handleNavClick}
                    data-cursor="Go"
                    className="inline-flex items-start gap-2 text-[clamp(2.4rem,6.5vw,5.4rem)] font-light tracking-[-0.03em] leading-[1.08] text-[#e7e4de] hover:text-white group-hover/menu:opacity-35 hover:!opacity-100 transition-all duration-300"
                  >
                    <span>{item.label}</span>
                    {item.count && (
                      <sup className="text-[13px] sm:text-[15px] font-normal text-[#00b4d8] tracking-[0.06em] mt-3 sm:mt-5">
                        {item.count}
                      </sup>
                    )}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          {/* Bottom Address & Quick Links Row (Exact Fleava Footer-inside-Menu) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-8 border-t border-white/10 text-[13px] text-white/60">
            <div>
              <p className="text-white font-medium mb-1.5">Surakarta, Indonesia</p>
              <p className="leading-relaxed">
                Jl. Tulang Bawang Tengah No. 26,<br />
                Kadipiro, Banjarsari, Surakarta 57136
              </p>
            </div>
            <div>
              <p className="text-white font-medium mb-1.5">Kontak</p>
              <a
                href="mailto:contact@tubatechno.com"
                className="block hover:text-white transition-colors"
              >
                contact@tubatechno.com
              </a>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-white transition-colors mt-1"
              >
                WhatsApp Consultation →
              </a>
            </div>
            <div className="flex flex-col gap-1.5">
              <Link href="/pricing" onClick={handleNavClick} className="hover:text-white transition-colors">
                Paket &amp; Harga
              </Link>
              <Link href="/news" onClick={handleNavClick} className="hover:text-white transition-colors">
                Journal &amp; Insight
              </Link>
              <Link href="/admin/login" onClick={handleNavClick} className="hover:text-white transition-colors">
                Admin Portal
              </Link>
            </div>
            <div className="flex items-end sm:justify-end gap-5 text-white/80 font-medium">
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#00b4d8] transition-colors">Ig</a>
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#00b4d8] transition-colors">Fb</a>
              <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#00b4d8] transition-colors">Tw</a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#00b4d8] transition-colors">In</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
