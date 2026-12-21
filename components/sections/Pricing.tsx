"use client";

import React, { useState, useEffect } from "react";
import { getApiUrl } from "@/utils/api";
import { staticPricingPackages } from "@/constants/staticData";
import PricingForm from "../forms/PricingForm";

const calculateDiscount = (original: string, current: string) => {
  const origNum = parseInt(String(original).replace(/\D/g, ""), 10);
  const currNum = parseInt(String(current).replace(/\D/g, ""), 10);
  if (origNum && currNum && origNum > currNum) {
    return Math.round(((origNum - currNum) / origNum) * 100);
  }
  return 0;
};

const models = [
  {
    num: "01",
    title: "Website & Sistem Siap Pakai",
    desc: "Aplikasi bisnis siap pakai dengan sistem sewa/langganan. Seluruh server, SSL, domain, dan pemeliharaan kami kelola penuh.",
    price: "Mulai Rp 199rb / bln",
  },
  {
    num: "02",
    title: "Aplikasi & Web Kustom",
    desc: "Solusi digital yang dirancang dari nol mengikuti proses bisnis unik Anda dengan 100% kepemilikan source code mandiri.",
    price: "Mulai Rp 5 Juta",
  },
  {
    num: "03",
    title: "Cloud Hosting & Infrastruktur",
    desc: "Server cloud NVMe berkecepatan tinggi dengan backup harian, proteksi berlapis, dan monitoring uptime 24/7.",
    price: "Mulai Rp 99rb / bln",
  },
  {
    num: "04",
    title: "Smart Solutions, AI & IoT",
    desc: "Integrasi kecerdasan buatan, otomasi alur kerja, dashboard telemetri real-time, dan sistem perangkat pintar.",
    price: "Custom Scope",
  },
  {
    num: "05",
    title: "IT Support & Maintenance",
    desc: "Pemeliharaan berkelanjutan, patching keamanan, mitigasi DDoS, serta migrasi cloud tanpa gangguan operasional.",
    price: "24/7 SLA",
  },
];

const hostingTiers = [
  { name: "Starter", spec: "1 Website · 10 GB SSD NVMe", note: "Ideal untuk Company Profile & Portfolio", price: "Rp 99rb / bln" },
  { name: "Business", spec: "10 Website · 50 GB SSD NVMe", note: "Ideal untuk UMKM & Perusahaan Aktif", price: "Rp 299rb / bln" },
  { name: "Enterprise", spec: "Unlimited · Dedicated CPU & RAM", note: "Performa tinggi & kebutuhan skala besar", price: "Rp 799rb / bln" },
];

const Pricing: React.FC = () => {
  const [billingMode, setBillingMode] = useState<"monthly" | "annual" | "lifetime">("monthly");
  const [packages, setPackages] = useState<any[]>(staticPricingPackages);
  const [isAdmin, setIsAdmin] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    setIsAdmin(localStorage.getItem("isAdmin") === "true");
    const handleSync = () => setIsAdmin(localStorage.getItem("isAdmin") === "true");
    window.addEventListener("admin-state-changed", handleSync);
    return () => window.removeEventListener("admin-state-changed", handleSync);
  }, []);

  useEffect(() => {
    const fetchPackages = async () => {
      setLoading(true);
      try {
        const res = await fetch(getApiUrl("/api/pricing"));
        const data = await res.json();
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setPackages(data.data);
        } else {
          setPackages(staticPricingPackages);
        }
      } catch {
        setPackages(staticPricingPackages);
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();
  }, [refreshTrigger]);

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus paket harga ini?")) return;
    try {
      const res = await fetch(getApiUrl(`/api/pricing/${id}`), { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setRefreshTrigger((prev) => prev + 1);
      } else {
        alert(data.message || "Gagal menghapus paket.");
      }
    } catch {
      alert("Terjadi kesalahan koneksi.");
    }
  };

  const handleEdit = (pkg: any) => {
    setEditData(pkg);
    setFormOpen(true);
  };

  const handleAddNew = () => {
    setEditData(null);
    setFormOpen(true);
  };

  const filteredPackages = packages.filter((p) => p.billing_type === billingMode);

  const modeTabs: { key: "monthly" | "annual" | "lifetime"; label: string; caption: string }[] = [
    {
      key: "monthly",
      label: "Sewa Bulanan",
      caption: "Bayar bulanan hemat tanpa beban modal besar. Server, domain, dan pemeliharaan kami tangani penuh.",
    },
    {
      key: "annual",
      label: "Sewa Tahunan",
      caption: "Lebih hemat dengan komitmen tahunan serta prioritas pemeliharaan dan update fitur.",
    },
    {
      key: "lifetime",
      label: "Beli Putus (Kustom)",
      caption: "Investasi satu kali untuk sistem kustom penuh dengan 100% hak kepemilikan source code.",
    },
  ];

  const activeCaption = modeTabs.find((m) => m.key === billingMode)?.caption || "";

  return (
    <div id="pricing" className="w-full font-jakarta">
      {/* ============================================================ */}
      {/* 1. ENGAGEMENT MODELS — Warm Cream Fleava Editorial Rows      */}
      {/* ============================================================ */}
      <section className="w-full bg-[#f4f1ec] text-[#141414] px-6 sm:px-10 lg:px-16 py-24 sm:py-32">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-20">
            <div>
              <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.24em] text-[#141414]/55 mb-5">
                / 01 — Collaboration Models
              </p>
              <h2 className="text-[clamp(2rem,4.4vw,3.6rem)] font-light tracking-[-0.03em] leading-[1.12] text-[#141414] max-w-3xl">
                Investasi transparan untuk <span className="text-[#0077b6]">hasil yang terukur.</span>
              </h2>
            </div>
            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.75] text-[#141414]/65 font-light max-w-sm">
              Pilih skema kerjasama yang paling sesuai dengan fase bisnis Anda — dari berlangganan siap pakai hingga pengembangan kustom penuh.
            </p>
          </div>

          <div className="border-t border-[#141414]/15">
            {models.map((item) => (
              <a
                key={item.num}
                href="#plans"
                data-cursor="Explore"
                className="group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline py-8 sm:py-10 border-b border-[#141414]/15 transition-colors hover:border-[#141414]/40"
              >
                <div className="lg:col-span-5 flex items-baseline gap-4">
                  <span className="text-[12px] font-medium tracking-[0.12em] text-[#0077b6]">
                    {item.num}
                  </span>
                  <h3 className="text-[clamp(1.35rem,2.4vw,2rem)] font-light tracking-[-0.025em] text-[#141414] group-hover:translate-x-1.5 transition-transform duration-300">
                    {item.title}
                  </h3>
                </div>
                <p className="lg:col-span-5 text-[14.5px] leading-[1.7] text-[#141414]/65 font-light">
                  {item.desc}
                </p>
                <div className="lg:col-span-2 flex items-center lg:justify-end gap-3 text-[13px] font-medium text-[#141414]">
                  <span>{item.price}</span>
                  <span className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all">→</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. INVESTMENT PLANS — Light-Grey Fleava Hairline Columns     */}
      {/* ============================================================ */}
      <section id="plans" className="w-full bg-[#e9e8e4] text-[#141414] px-6 sm:px-10 lg:px-16 py-24 sm:py-32">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 sm:mb-16">
            <div>
              <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.24em] text-[#141414]/55 mb-5">
                / 02 — Investment Plans
              </p>
              <h2 className="text-[clamp(2rem,4.4vw,3.6rem)] font-light tracking-[-0.03em] leading-[1.12] text-[#141414]">
                Pilih model pembayaran.
              </h2>
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={handleAddNew}
                className="self-start md:self-auto px-5 py-2.5 border border-[#141414] text-[12px] uppercase tracking-[0.18em] font-medium hover:bg-[#141414] hover:text-white transition-colors cursor-pointer"
              >
                + Tambah Paket
              </button>
            )}
          </div>

          {/* Minimalist Fleava Underline Switcher */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-10 border-b border-[#141414]/15 mb-6">
            {modeTabs.map((tab) => {
              const active = billingMode === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setBillingMode(tab.key)}
                  className={`relative pb-4 text-[13px] sm:text-[14px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    active ? "text-[#141414] font-semibold" : "text-[#141414]/45 hover:text-[#141414]/80 font-normal"
                  }`}
                >
                  {tab.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#0077b6] transition-transform duration-300 origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <p className="text-[14.5px] text-[#141414]/65 font-light max-w-xl mb-14 sm:mb-16">
            {activeCaption}
          </p>

          {/* Editorial Hairline Pricing Columns (Zero Rounded SaaS Cards) */}
          {loading ? (
            <div className="py-16 text-[13px] uppercase tracking-[0.2em] text-[#141414]/50">
              Loading plans...
            </div>
          ) : filteredPackages.length === 0 ? (
            <div className="py-16 border-t border-b border-[#141414]/15 text-[15px] text-[#141414]/60 font-light">
              Belum ada paket untuk kategori ini. Hubungi tim kami untuk penawaran khusus.
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-[#141414]/15">
              {filteredPackages.map((pkg, idx) => {
                const features: string[] = Array.isArray(pkg.features)
                  ? pkg.features
                  : typeof pkg.features === "string"
                  ? (() => {
                      try {
                        const parsed = JSON.parse(pkg.features);
                        return Array.isArray(parsed) ? parsed : [];
                      } catch {
                        return pkg.features.split("\n").filter(Boolean);
                      }
                    })()
                  : [];

                const discount = pkg.original_price
                  ? calculateDiscount(String(pkg.original_price), String(pkg.price))
                  : 0;
                const isPopular = Boolean(pkg.is_popular);

                return (
                  <div
                    key={pkg.id || idx}
                    className={`relative flex flex-col justify-between py-10 sm:py-12 border-b border-[#141414]/15 ${
                      idx > 0 ? "lg:pl-10 lg:border-l lg:border-[#141414]/15" : ""
                    } ${idx < filteredPackages.length - 1 ? "lg:pr-10" : ""}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div className="flex items-baseline gap-2.5">
                          <span className="text-[11px] font-medium tracking-[0.16em] text-[#0077b6]">
                            0{idx + 1}
                          </span>
                          <h3 className="text-[22px] sm:text-[24px] font-normal tracking-[-0.02em] text-[#141414]">
                            {pkg.name}
                          </h3>
                        </div>
                        {isPopular && (
                          <span className="text-[10px] uppercase tracking-[0.2em] text-[#0077b6] border-b border-[#0077b6] pb-0.5">
                            Recommended
                          </span>
                        )}
                      </div>

                      {/* Price Display */}
                      <div className="mb-8 min-h-[84px] flex flex-col justify-end">
                        {pkg.original_price && (
                          <div className="flex items-center gap-3 mb-1.5 text-[13px] text-[#141414]/45">
                            <span className="line-through">{pkg.original_price}</span>
                            {discount > 0 && (
                              <span className="text-[#0077b6] font-medium">
                                Save {discount}%
                              </span>
                            )}
                          </div>
                        )}
                        <div className="text-[clamp(2.2rem,3.4vw,3.1rem)] font-light tracking-[-0.04em] leading-none text-[#141414]">
                          {pkg.price}
                        </div>
                        {pkg.period && (
                          <span className="text-[12px] uppercase tracking-[0.16em] text-[#141414]/50 mt-2">
                            {pkg.period}
                          </span>
                        )}
                      </div>

                      {/* Features */}
                      <div className="pt-6 border-t border-[#141414]/12">
                        <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#141414]/45 mb-4">
                          / Included
                        </p>
                        <ul className="space-y-3 text-[14px] text-[#141414]/75 font-light">
                          {features.map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-3">
                              <span className="text-[#0077b6] mt-0.5">—</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="mt-10 pt-6 flex items-center justify-between gap-4">
                      <a
                        href={`https://wa.me/6281234567890?text=${encodeURIComponent(
                          `Halo TubaTechno, saya tertarik dengan paket ${pkg.name} (${pkg.price}).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="Talk"
                        className="inline-flex items-center gap-4 group text-[13.5px] font-medium tracking-[0.02em] text-[#141414]"
                      >
                        <span className="border-b border-[#141414]/30 group-hover:border-[#0077b6] pb-0.5 transition-colors">
                          Mulai Konsultasi
                        </span>
                        <span
                          className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                            isPopular
                              ? "bg-[#141414] border-[#141414] text-white group-hover:bg-[#0077b6] group-hover:border-[#0077b6]"
                              : "border-[#141414]/30 text-[#141414] group-hover:bg-[#141414] group-hover:text-white"
                          }`}
                        >
                          <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                        </span>
                      </a>

                      {isAdmin && pkg.id && (
                        <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.14em]">
                          <button
                            type="button"
                            onClick={() => handleEdit(pkg)}
                            className="text-[#0077b6] hover:underline cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(pkg.id)}
                            className="text-rose-600 hover:underline cursor-pointer"
                          >
                            Hapus
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. CLOUD HOSTING — Dark Charcoal Fleava Editorial Strip      */}
      {/* ============================================================ */}
      <section className="w-full bg-[#111111] text-[#e7e4de] px-6 sm:px-10 lg:px-16 py-24 sm:py-32 border-t border-white/10">
        <div className="max-w-[1320px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.24em] text-white/50 mb-5">
                / 03 — Infrastructure
              </p>
              <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-light tracking-[-0.03em] leading-[1.15] text-white">
                Cloud Hosting &amp; Infrastruktur Terkelola.
              </h2>
              <p className="mt-5 text-[14.5px] leading-[1.75] text-white/60 font-light max-w-md">
                Infrastruktur server SSD NVMe cepat dengan proteksi berlapis, backup harian, dan SSL otomatis agar sistem Anda online tanpa gangguan.
              </p>
            </div>

            <div className="lg:col-span-7 border-t border-white/15">
              {hostingTiers.map((tier) => (
                <div
                  key={tier.name}
                  className="py-6 sm:py-7 border-b border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-[20px] font-light text-white tracking-[-0.02em]">
                      {tier.name}
                    </div>
                    <div className="text-[13px] text-white/50 font-light mt-1">
                      {tier.spec} · {tier.note}
                    </div>
                  </div>
                  <div className="text-[16px] font-normal text-[#00b4d8] tracking-[-0.01em] whitespace-nowrap">
                    {tier.price}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PricingForm
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditData(null);
        }}
        onSave={() => setRefreshTrigger((prev) => prev + 1)}
        editData={editData}
      />
    </div>
  );
};

export default Pricing;
