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
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Talk"
            className="inline-block text-[clamp(2.9rem,12vw,9.5rem)] font-light tracking-[-0.04em] leading-[0.95] text-[#e7e4de] hover:text-white transition-all duration-500 group"
          >
            Let&apos;s Talk<span className="text-[#00b4d8] group-hover:translate-x-2 inline-block transition-transform duration-300">.</span>
          </a>
          <div className="mt-8 flex flex-wrap items-center gap-6 text-[14px] text-white/70">
            <a
              href="mailto:contact@tubatechno.com"
              className="border-b border-white/25 hover:border-[#00b4d8] hover:text-white pb-1 transition-colors"
            >
              contact@tubatechno.com
            </a>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-white/25 hover:border-[#00b4d8] hover:text-white pb-1 transition-colors"
            >
              WhatsApp Studio →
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
                  Surakarta Studio
                </strong>
                Jl. Tulang Bawang Tengah No. 26,<br />
                Kadipiro, Banjarsari, Surakarta 57136,<br />
                Indonesia
              </address>
            </div>

            <div className="flex flex-col gap-2 text-white/75">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <Link href="/#works" className="hover:text-white transition-colors">
                Works <sup className="text-[10px] text-[#00b4d8] ml-0.5">06</sup>
              </Link>
              <Link href="/#expertise" className="hover:text-white transition-colors">
                Expertise <sup className="text-[10px] text-[#00b4d8] ml-0.5">06</sup>
              </Link>
              <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
              <Link href="/news" className="hover:text-white transition-colors">
                Journal <sup className="text-[10px] text-[#00b4d8] ml-0.5">06</sup>
              </Link>
            </div>

            <div className="flex flex-col gap-2 text-white/75">
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Inquiries
              </a>
              <a
                href="mailto:contact@tubatechno.com"
                className="hover:text-white transition-colors"
              >
                Contact Us
              </a>
              <Link href="/admin/login" className="hover:text-white transition-colors">
                Admin Login
              </Link>
            </div>

            <div className="flex flex-col justify-between gap-4">
              <div className="flex items-center gap-5 text-white/80 font-medium">
                <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#00b4d8] transition-colors">Fb</a>
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#00b4d8] transition-colors">Ig</a>
                <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#00b4d8] transition-colors">Tw</a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#00b4d8] transition-colors">In</a>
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
