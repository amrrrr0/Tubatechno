"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { staticNews } from "@/constants/staticData";

interface NewsItem {
  id: number;
  title: string;
  slug: string;
  content: string;
  image_url: string | null;
  author: string;
  seo_title: string;
  seo_description: string;
  seo_keywords: string | null;
  status: string;
  views: number;
  published_at: string | null;
  created_at: string;
  project_url?: string;
}

interface NewsProps {
  isDashboard?: boolean;
  initialNews?: NewsItem[];
}

const News: React.FC<NewsProps> = ({ isDashboard = false, initialNews }) => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"all" | "published">("all");

  const sourceList = initialNews && initialNews.length > 0 ? initialNews : staticNews;

  const displayedNews = useMemo(() => {
    let result = sourceList.filter((item) => item.status === "published");

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.content.toLowerCase().includes(q) ||
          item.author.toLowerCase().includes(q) ||
          (item.project_url || "").toLowerCase().includes(q)
      );
    }

    if (sortBy === "published") {
      result = [...result].sort((a, b) => {
        const dateA = a.published_at ? new Date(a.published_at).getTime() : 0;
        const dateB = b.published_at ? new Date(b.published_at).getTime() : 0;
        return dateB - dateA;
      });
    } else {
      result = [...result].sort((a, b) => (b.views || 0) - (a.views || 0));
    }

    return isDashboard ? result.slice(0, 3) : result;
  }, [sourceList, searchQuery, sortBy, isDashboard]);

  const formatDateShort = (dateStr: string | null) => {
    if (!dateStr) return "—";
    try {
      return new Date(dateStr).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return "—";
    }
  };

  return (
    <section id="news" className="flex flex-col relative font-jakarta text-[#141414]">
      {/* Filter & Search Bar Row (Minimalist Fleava Underlines) */}
      {!isDashboard && (
        <div className="flex flex-col md:flex-row gap-6 md:items-end justify-between border-b border-[#141414]/15 pb-5 mb-4 w-full">
          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            {[
              { key: "all", label: "Semua Karya" },
              { key: "published", label: "Terbaru" },
            ].map((tab) => {
              const active = sortBy === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSortBy(tab.key as "all" | "published")}
                  className={`relative pb-2 text-[12.5px] sm:text-[13px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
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

          <div className="relative w-full md:w-[300px]">
            <input
              type="text"
              placeholder="Cari proyek atau domain..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-b border-[#141414]/25 focus:border-[#0077b6] pb-2 pl-6 pr-2 text-[14px] text-[#141414] placeholder:text-[#141414]/40 focus:outline-none transition-colors"
            />
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="absolute left-0 top-1 text-[#141414]/45"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
        </div>
      )}

      {/* Fleava Editorial Hairline Article Rows */}
      <div className="w-full">
        {displayedNews.length === 0 ? (
          <div className="py-20 border-b border-[#141414]/15 text-[15px] text-[#141414]/55 font-light">
            Tidak ada proyek yang cocok dengan pencarian Anda.
          </div>
        ) : (
          <ol className="flex flex-col">
            {displayedNews.map((item, idx) => {
              const excerpt = item.seo_description || item.content.slice(0, 160) + "...";

              return (
                <li
                  key={item.id}
                  className="group border-b border-[#141414]/15 py-8 sm:py-12 transition-colors hover:border-[#141414]/40"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                    {item.image_url && (
                      <button
                        type="button"
                        onClick={() => router.push(`/news/${item.slug}`)}
                        data-cursor="Read"
                        className="lg:col-span-3 w-full aspect-[16/10] overflow-hidden bg-[#e2dfd8] cursor-pointer text-left block"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image_url}
                          alt={item.title}
                          className="w-full h-full object-cover object-top grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                        />
                      </button>
                    )}

                    <div className={item.image_url ? "lg:col-span-6" : "lg:col-span-9"}>
                      <div className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.2em] text-[#141414]/50 mb-3">
                        <span className="text-[#0077b6] font-medium">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{formatDateShort(item.published_at || item.created_at)}</span>
                        <span>/ {item.author || "TubaTechno"}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => router.push(`/news/${item.slug}`)}
                        data-cursor="Read"
                        className="text-left block w-full cursor-pointer"
                      >
                        <h3 className="text-[clamp(1.35rem,2.4vw,2.1rem)] font-light tracking-[-0.025em] leading-[1.2] text-[#141414] group-hover:text-[#0077b6] transition-colors">
                          {item.title}
                        </h3>
                      </button>

                      <p className="mt-4 text-[14.5px] leading-[1.72] text-[#141414]/65 font-light line-clamp-2 max-w-2xl">
                        {excerpt}
                      </p>

                      {item.project_url && (
                        <a
                          href={item.project_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 mt-4 text-[12px] uppercase tracking-[0.16em] text-[#0077b6] border-b border-[#0077b6]/40 hover:border-[#0077b6] pb-0.5 transition-colors"
                        >
                          <span>{item.project_url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                          <span>↗</span>
                        </a>
                      )}
                    </div>

                    <div className="lg:col-span-3 flex flex-wrap lg:flex-col items-center lg:items-end justify-between gap-4 pt-1">
                      <button
                        type="button"
                        onClick={() => router.push(`/news/${item.slug}`)}
                        data-cursor="Read"
                        className="inline-flex items-center gap-3 text-[13px] font-medium text-[#141414] cursor-pointer group/btn"
                      >
                        <span className="border-b border-[#141414]/30 group-hover/btn:border-[#0077b6] pb-0.5 transition-colors">
                          Lihat Karya
                        </span>
                        <span className="w-9 h-9 rounded-full border border-[#141414]/25 group-hover/btn:bg-[#141414] group-hover/btn:text-white flex items-center justify-center transition-all duration-300">
                          →
                        </span>
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      {isDashboard && displayedNews.length > 0 && (
        <div className="flex justify-center mt-12">
          <Link
            href="/news"
            className="inline-flex items-center gap-4 text-[13.5px] font-medium text-[#141414] group"
          >
            <span className="border-b border-[#141414]/30 group-hover:border-[#0077b6] pb-0.5 transition-colors">
              Explore the Journal
            </span>
            <span className="w-10 h-10 rounded-full border border-[#141414]/25 group-hover:bg-[#141414] group-hover:text-white flex items-center justify-center transition-all duration-300">
              →
            </span>
          </Link>
        </div>
      )}
    </section>
  );
};

export default News;
