"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getApiUrl } from "@/utils/api";
import { staticNews } from "@/constants/staticData";

interface NewsItem {
  id: number;
  title: string;
  slug: string;
  content: string;
  image_url: string | null;
  author: string;
  seo_description: string;
  published_at: string | null;
  created_at: string;
}

const FleavaJournal: React.FC = () => {
  const [items, setItems] = useState<NewsItem[]>(staticNews.slice(0, 3));
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await fetch(getApiUrl("/api/news?status=published"));
        const data = await res.json();
        if (mounted && data.success && Array.isArray(data.data) && data.data.length > 0) {
          setItems(data.data.slice(0, 3));
        }
      } catch {
        // fallback to staticNews
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section
      id="journal"
      onMouseMove={handleMouseMove}
      className="relative w-full bg-[#111111] text-[#e7e4de] font-jakarta px-6 sm:px-10 lg:px-16 py-28 sm:py-36 overflow-hidden border-t border-white/10"
    >
      <div className="max-w-[1320px] mx-auto">
        <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.24em] text-white/50 mb-12 sm:mb-16">
          / Featured Stories
        </p>

        {/* Fleava Signature Journal List */}
        <ol className="flex flex-col border-t border-white/15">
          {items.map((item, idx) => {
            const excerpt = item.seo_description || item.content.slice(0, 140) + "...";
            const imgSrc = item.image_url
              ? item.image_url.startsWith("http") || item.image_url.startsWith("/")
                ? item.image_url
                : getApiUrl(item.image_url)
              : null;

            return (
              <li
                key={item.id}
                className="border-b border-white/15"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <Link
                  href={`/news/${item.slug}`}
                  data-cursor="Read"
                  className="group py-9 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start transition-opacity duration-300"
                  style={{
                    opacity: hoveredIdx !== null && hoveredIdx !== idx ? 0.35 : 1,
                  }}
                >
                  <div className="lg:col-span-7">
                    <h4 className="text-[clamp(1.45rem,2.6vw,2.25rem)] font-light tracking-[-0.025em] leading-[1.2] text-[#e7e4de] group-hover:text-white group-hover:translate-x-1.5 transition-all duration-300">
                      {item.title}
                    </h4>
                  </div>
                  <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                    <p className="text-[14.5px] leading-[1.7] text-white/55 font-light line-clamp-3">
                      {excerpt}
                    </p>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#00b4d8]">
                      / Insight — {item.author || "TubaTechno"}
                    </span>
                  </div>
                </Link>

                {/* Desktop Floating Hover Preview Image (Exact Fleava .motion_hover__img) */}
                {hoveredIdx === idx && imgSrc && (
                  <div
                    className="hidden lg:block fixed z-[50] w-[300px] h-[200px] pointer-events-none overflow-hidden rounded-sm shadow-2xl transition-opacity duration-200"
                    style={{
                      left: cursorPos.x + 28,
                      top: cursorPos.y - 100,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imgSrc}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {/* Centered Magnetic Explore Link */}
        <div className="mt-16 flex justify-center">
          <Link
            href="/news"
            data-cursor="Journal"
            className="inline-flex items-center gap-4 group text-[14px] font-medium tracking-[0.02em] text-[#e7e4de] hover:text-white"
          >
            <span className="border-b border-white/30 group-hover:border-[#00b4d8] pb-0.5 transition-colors">
              Explore the Journal
            </span>
            <span className="w-11 h-11 rounded-full border border-white/30 group-hover:bg-white group-hover:text-[#0a0a0a] flex items-center justify-center transition-all duration-300">
              <span className="group-hover:translate-x-0.5 transition-transform">→</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FleavaJournal;
