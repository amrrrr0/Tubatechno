"use client";

import React from "react";
import Link from "next/link";

const FleavaIntro: React.FC = () => {
  return (
    <section
      id="intro"
      className="relative w-full bg-[#f4f1ec] text-[#141414] font-jakarta px-5 sm:px-10 lg:px-16 py-20 sm:py-32 lg:py-44"
    >
      <div className="max-w-[1320px] mx-auto">
        <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.24em] text-[#141414]/55 mb-6 sm:mb-8">
          / Introduction
        </p>

        <h2 className="text-[clamp(1.8rem,5.2vw,4.5rem)] font-light tracking-[-0.035em] leading-[1.12] sm:leading-[1.1] text-[#141414] max-w-5xl">
          Mempercepat Brand Digital —{" "}
          <span className="text-[#0077b6]">Selangkah lebih maju.</span>
        </h2>

        <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-start-5 lg:col-span-6">
            <p className="text-[16px] sm:text-[18px] leading-[1.78] text-[#141414]/75 font-light">
              TubaTechno adalah studio rekayasa perangkat lunak independen asal Surakarta. Kami memadukan desain editorial yang tajam, arsitektur sistem berkinerja tinggi, dan pendekatan bisnis nyata untuk membantu perusahaan membangun produk digital yang tahan lama.
            </p>
            <p className="text-[15px] sm:text-[16.5px] leading-[1.78] text-[#141414]/65 font-light mt-5">
              Mulai dari pembuatan website kustom dengan 100% kepemilikan source code, platform sewa siap pakai tanpa beban investasi besar, hingga aplikasi mobile &amp; otomasi berbasis AI.
            </p>

            {/* Fleava Signature Magnetic Circle Arrow Link */}
            <Link
              href="/pricing"
              data-cursor="Explore"
              className="inline-flex items-center gap-4 mt-10 group text-[14px] font-medium tracking-[0.02em] text-[#141414]"
            >
              <span className="border-b border-[#141414]/30 group-hover:border-[#0077b6] pb-0.5 transition-colors">
                Lihat Paket &amp; Layanan
              </span>
              <span className="w-11 h-11 rounded-full border border-[#141414]/25 group-hover:bg-[#141414] group-hover:border-[#141414] group-hover:text-white flex items-center justify-center transition-all duration-300">
                <span className="group-hover:translate-x-0.5 transition-transform">→</span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FleavaIntro;
