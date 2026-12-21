"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { logo } from "@/public/assets";
import { FleavaHeroCanvas } from "@/components/sections/FleavaHeroCanvas";

const Footer: React.FC = () => {
  return (
    <footer
      id="contact"
      className="relative w-full bg-[#0a0a0a] text-[#e7e4de] overflow-hidden font-jakarta"
    >
      {/* Ambient Animated Blob Background (Exact Fleava Footer Signature) */}
      <div className="absolute inset-0 opacity-55 pointer-events-none">
        <FleavaHeroCanvas variant="footer" />
      </div>

      <div className="relative z-10 w-full px-5 sm:px-10 lg:px-16 pt-20 sm:pt-32 lg:pt-36 pb-10 sm:pb-12 flex flex-col justify-between min-h-[68vh] sm:min-h-[78vh]">
        {/* Monumental Let's Talk CTA */}
        <div className="my-auto py-8 sm:py-12">
          <p className="text-[11px] uppercase tracking-[0.24em] text-white/50 mb-4 sm:mb-5">
            / Ready to collaborate?
          </p>
          <a
            href="mailto:tubatechnoo@gmail.com"
            data-cursor="Talk"
            className="inline-block text-[clamp(2.9rem,12vw,9.5rem)] font-light tracking-[-0.04em] leading-[0.95] text-[#e7e4de] hover:text-white transition-all duration-500 group"
          >
            Let&apos;s Talk<span className="text-[#00b4d8] group-hover:translate-x-2 inline-block transition-transform duration-300">.</span>
          </a>
          <div className="mt-8 flex flex-wrap items-center gap-6 text-[14px] text-white/70">
            <a
              href="mailto:tubatechnoo@gmail.com"
              className="border-b border-white/25 hover:border-[#00b4d8] hover:text-white pb-1 transition-colors"
            >
              tubatechnoo@gmail.com
            </a>
            <a
              href="https://www.instagram.com/tubatechno?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-white/25 hover:border-[#00b4d8] hover:text-white pb-1 transition-colors"
            >
              Instagram →
            </a>
          </div>
        </div>

        {/* Bottom Address & Navigation Grid */}
        <div className="pt-12 border-t border-white/10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 text-[13px]">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src={logo}
                  alt="TubaTechno"
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain"
                />
                <span className="text-white font-semibold text-[16px] tracking-[-0.02em]">
                  TubaTechno
                </span>
              </div>
              <address className="not-italic text-white/55 leading-relaxed max-w-xs">
                <strong className="text-white/85 font-medium block mb-1">
                  Surakarta
                </strong>
                Jl. Tulang Bawang Tengah No. 26,<br />
                Kadipiro, Banjarsari, Surakarta 57136,<br />
                Indonesia
              </address>
            </div>

            <div className="flex flex-col gap-2 text-white/75">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <Link href="/#works" className="hover:text-white transition-colors">
                Works <sup className="text-[10px] text-[#00b4d8] ml-0.5">18</sup>
              </Link>
              <Link href="/#expertise" className="hover:text-white transition-colors">
                Expertise <sup className="text-[10px] text-[#00b4d8] ml-0.5">06</sup>
              </Link>
              <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
              <Link href="/news" className="hover:text-white transition-colors">
                Journal <sup className="text-[10px] text-[#00b4d8] ml-0.5">18</sup>
              </Link>
            </div>

            <div className="flex flex-col gap-2 text-white/75">
              <a
                href="mailto:tubatechnoo@gmail.com?subject=Inquiry%20-%20TubaTechno"
                className="hover:text-white transition-colors"
              >
                Inquiries
              </a>
              <a
                href="mailto:tubatechnoo@gmail.com"
                className="hover:text-white transition-colors"
              >
                Contact Us
              </a>
              <Link href="/admin/login" className="hover:text-white transition-colors">
                Admin Login
              </Link>
            </div>

            <div className="flex flex-col justify-between gap-4">
              <div className="flex items-center gap-4 text-white/75">
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-[#00b4d8] transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/tubatechno?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-[#00b4d8] transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://twitter.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X / Twitter"
                  className="hover:text-[#00b4d8] transition-colors"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-[#00b4d8] transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                  </svg>
                </a>
              </div>
              <p className="text-[12px] text-white/40">
                © {new Date().getFullYear()} TubaTechno. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
