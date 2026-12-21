"use client";

import React, { useState } from "react";
import Link from "next/link";

interface ExpertiseItem {
  num: string;
  title: string;
  subtitle: string;
  desc: string;
  bg: string;
  text: string;
  href: string;
}

const expertiseList: ExpertiseItem[] = [
  {
    num: "01",
    title: "Digital Strategy",
    subtitle: "Arsitektur & Roadmap Produk",
    desc: "Riset kebutuhan bisnis, pemetaan sistem, dan perencanaan infrastruktur digital agar setiap investasi teknologi tepat sasaran.",
    bg: "#102330",
    text: "#dff3ff",
    href: "/pricing",
  },
  {
    num: "02",
    title: "Web + App Development",
    subtitle: "Sistem Kustom · Full IP Ownership",
    desc: "Pengembangan website enterprise, dashboard operasional, serta aplikasi iOS & Android berkinerja tinggi dengan 100% hak milik kode sumber.",
    bg: "#0b2838",
    text: "#d4efff",
    href: "/pricing",
  },
  {
    num: "03",
    title: "SaaS & Sewa Web",
    subtitle: "Siap Pakai & Terkelola Penuh",
    desc: "Solusi platform bisnis, company profile, dan sistem manajemen instan tanpa modal besar—sudah termasuk hosting, SSL, dan maintenance.",
    bg: "#0d2927",
    text: "#d2f0ec",
    href: "/pricing",
  },
  {
    num: "04",
    title: "UI/UX Design",
    subtitle: "Antarmuka Editorial & Modern",
    desc: "Perancangan pengalaman pengguna yang intuitif, rapi, dan memikat sehingga meningkatkan kepercayaan serta konversi pengunjung Anda.",
    bg: "#1c2033",
    text: "#dde3ff",
    href: "/pricing",
  },
  {
    num: "05",
    title: "AI & Automation",
    subtitle: "Otomasi Cerdas & IoT Systems",
    desc: "Integrasi kecerdasan buatan, chatbot bisnis, analitik otomatis, dan perangkat IoT untuk efisiensi operasional skala modern.",
    bg: "#142733",
    text: "#cfeaf7",
    href: "/news",
  },
  {
    num: "06",
    title: "Cloud & IT Support",
    subtitle: "Keamanan & Pemeliharaan 24/7",
    desc: "Audit keamanan, migrasi cloud tanpa downtime, backup rutin, serta dukungan teknis berkelanjutan agar sistem selalu optimal.",
    bg: "#1a1f24",
    text: "#e2e6ea",
    href: "#contact",
  },
];

export const Business: React.FC = () => {
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered !== null ? expertiseList[hovered] : null;

  return (
    <section
      id="expertise"
      className="relative w-full transition-colors duration-700 ease-out font-jakarta px-5 sm:px-10 lg:px-16 py-20 sm:py-32 lg:py-36 overflow-hidden"
      style={{
        backgroundColor: active ? active.bg : "#f4f1ec",
        color: active ? active.text : "#141414",
      }}
    >
      <div id="works" className="absolute -top-24" />

      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 sm:mb-20">
          <p
            className="text-[11px] sm:text-[12px] uppercase tracking-[0.24em] transition-opacity duration-500"
            style={{ opacity: active ? 0.65 : 0.55 }}
          >
            / Our Expertise
          </p>
          <p
            className="text-[13.5px] sm:text-[14.5px] max-w-sm font-light leading-relaxed transition-opacity duration-500"
            style={{ opacity: active ? 0.8 : 0.65 }}
          >
            {active
              ? active.desc
              : "Enam disiplin inti rekayasa digital yang kami kembangkan untuk mempercepat pertumbuhan brand dan bisnis."}
          </p>
        </div>

        {/* Fleava Signature Huge Stacked Expertise Links */}
        <nav className="flex flex-col border-t transition-colors duration-500"
          style={{ borderColor: active ? "rgba(255,255,255,0.14)" : "rgba(20,20,20,0.14)" }}
        >
          {expertiseList.map((item, idx) => {
            const isActive = hovered === idx;
            const dimmed = hovered !== null && !isActive;

            return (
              <Link
                key={item.num}
                href={item.href}
                data-cursor="Explore"
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-6 sm:py-8 border-b transition-all duration-300"
                style={{
                  borderColor: active ? "rgba(255,255,255,0.14)" : "rgba(20,20,20,0.14)",
                  opacity: dimmed ? 0.35 : 1,
                }}
              >
                <div className="flex items-start gap-2 sm:gap-3 min-w-0">
                  <span
                    className={`text-[clamp(1.5rem,4.8vw,4.2rem)] font-light tracking-[-0.03em] leading-[1.1] sm:leading-[1.06] break-words transition-transform duration-300 ${
                      isActive ? "translate-x-2" : ""
                    }`}
                  >
                    {item.title}
                  </span>
                  <sup className="text-[11px] sm:text-[13px] font-medium tracking-[0.06em] mt-1.5 sm:mt-3.5 text-[#00b4d8] shrink-0">
                    {item.num}
                  </sup>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 text-[13px] sm:text-[14px] font-light opacity-70 group-hover:opacity-100 transition-opacity">
                  <span>{item.subtitle}</span>
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Magnetic Action */}
        <div className="mt-14 flex items-center justify-between">
          <Link
            href="/pricing"
            data-cursor="Pricing"
            className="inline-flex items-center gap-4 group text-[14px] font-medium tracking-[0.02em]"
          >
            <span
              className="border-b pb-0.5 transition-colors"
              style={{ borderColor: active ? "rgba(255,255,255,0.35)" : "rgba(20,20,20,0.3)" }}
            >
              Explore all Expertise &amp; Pricing
            </span>
            <span
              className="w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300"
              style={{
                borderColor: active ? "rgba(255,255,255,0.35)" : "rgba(20,20,20,0.25)",
              }}
            >
              <span className="group-hover:translate-x-0.5 transition-transform">→</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Business;
