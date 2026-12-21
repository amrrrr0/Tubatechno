"use client";

import React from "react";

const metrics = [
  { value: "50+", label: "Proyek Selesai" },
  { value: "30+", label: "Klien & Mitra" },
  { value: "99%", label: "Kepuasan Klien" },
  { value: "100%", label: "Kepemilikan Kode" },
];

const FleavaRecognition: React.FC = () => {
  return (
    <section className="w-full bg-[#e9e8e4] text-[#141414] font-jakarta px-5 sm:px-10 lg:px-16 py-20 sm:py-28 lg:py-32">
      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.24em] text-[#141414]/55 mb-5 sm:mb-6">
              / Industry Standards
            </p>
            <h3 className="text-[clamp(1.6rem,4vw,3.4rem)] font-light tracking-[-0.03em] leading-[1.16] sm:leading-[1.15] text-[#141414]">
              Berkomitmen menghadirkan inovasi digital terbaik, keamanan sistem yang teruji, dan hasil nyata yang dapat diandalkan.
            </h3>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-[14px] sm:text-[14.5px] leading-[1.7] text-[#141414]/65 font-light max-w-xs lg:ml-auto">
              Dipercaya institusi pendidikan, layanan kesehatan, dan bisnis nasional dari Surakarta hingga seluruh Indonesia.
            </p>
          </div>
        </div>

        {/* Clean Hairline Metrics Row (Zero Heavy Card Clutter) */}
        <div className="mt-12 sm:mt-20 pt-8 sm:pt-10 border-t border-[#141414]/15 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10">
          {metrics.map((m) => (
            <div key={m.label}>
              <div className="text-[clamp(2rem,4.5vw,3.8rem)] font-light tracking-[-0.04em] leading-none text-[#141414]">
                {m.value}
              </div>
              <div className="mt-2.5 sm:mt-3 text-[11px] sm:text-[12px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#141414]/55">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FleavaRecognition;
