import React from "react";
import styles from "@/styles/style";
import { Navbar, Footer } from "@/components";
import { getApiUrl } from "@/utils/api";
import { staticNews } from "@/constants/staticData";
import ScrollReveal from "@/components/ScrollReveal";
import ViewCounter from "./ViewCounter";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return staticNews.map((item) => ({ slug: item.slug }));
}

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
  updated_at?: string;
  project_url?: string;
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getNewsBySlug(slug: string): Promise<NewsItem | null> {
  const fallback = staticNews.find((n) => n.slug === slug);
  if (fallback) return fallback as NewsItem;
  try {
    const res = await fetch(getApiUrl(`/api/news/${slug}`), {
      next: { revalidate: 60 }
    });
    const data = await res.json();
    if (data.success && data.data) return data.data;
  } catch (err) {
    console.error("Gagal mengambil detail berita di server:", err);
  }
  return null;
}

async function getOtherPublishedNews(excludeId: number): Promise<NewsItem[]> {
  return staticNews.filter((item) => item.id !== excludeId) as NewsItem[];
}

function getReadingTime(text: string): number {
  const wordsPerMinute = 225;
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const news = await getNewsBySlug(slug);

  if (!news) {
    return {
      title: "Tubatechno",
      description: "Maaf, artikel yang Anda cari tidak dapat ditemukan di portal kami.",
    };
  }

  const title = "Tubatechno";
  const description = news.seo_description || news.content.substring(0, 160).replace(/<[^>]*>/g, "");
  const keywords = news.seo_keywords || "tubatechno, berita, iot, software house";
  const imageUrl = news.image_url || "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80";

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: `/news/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      url: `/news/${slug}`,
      images: [{ url: imageUrl }],
      publishedTime: news.published_at || news.created_at,
      modifiedTime: news.updated_at || news.created_at,
      authors: [news.author],
      siteName: "TubaTechno",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
    }
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const news = await getNewsBySlug(slug);

  if (!news) {
    return (
      <main className="bg-[#f8fafc] text-slate-900 w-full min-h-screen flex flex-col justify-between font-jakarta">
        <div className={`${styles.paddingX} ${styles.flexCenter} bg-[#f8fafc]/90 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200/80`}>
          <div className={`${styles.boxWidth}`}>
            <Navbar />
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center py-20 gap-4 text-center px-4">
          <h2 className="font-jakarta font-bold text-[24px] text-slate-900">Artikel Tidak Ditemukan</h2>
          <p className="font-jakarta text-[14px] text-slate-600 max-w-[400px]">
            Maaf, artikel yang Anda cari tidak ada atau telah dihapus.
          </p>
          <a
            href="/news"
            className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-[#0077b6] text-white font-jakarta font-semibold text-[13px] transition-all shadow-xs"
          >
            Kembali ke Berita
          </a>
        </div>

        <div className={`bg-white border-t border-slate-200/90 ${styles.paddingX}`}>
          <div className={`${styles.boxWidth}`}>
            <Footer />
          </div>
        </div>
      </main>
    );
  }

  const otherNewsList = await getOtherPublishedNews(news.id);

  const publishDate = news.published_at
    ? new Date(news.published_at).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : new Date(news.created_at).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });

  const keywordsArray = news.seo_keywords
    ? news.seo_keywords.split(",").map((k) => k.trim())
    : [];

  const readingTime = getReadingTime(news.content);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "headline": news.title,
    "description": news.seo_description || news.content.substring(0, 160).replace(/<[^>]*>/g, ""),
    "image": [
      news.image_url || "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
    ],
    "datePublished": news.published_at || news.created_at,
    "dateModified": news.updated_at || news.created_at,
    "author": [
      {
        "@type": "Person",
        "name": news.author || "Tim TubaTechno"
      }
    ],
    "publisher": {
      "@type": "Organization",
      "name": "TubaTechno",
      "logo": {
        "@type": "ImageObject",
        "url": "https://tubatechno.co/assets/brand/logo-icon.png"
      }
    }
  };

  const imgSrc =
    (news.image_url ? news.image_url.replace(/^https?:\/\/localhost:5000/, "") : null) ||
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80";

  return (
    <main className="bg-[#0a0a0a] text-[#e7e4de] w-full overflow-x-clip min-h-screen flex flex-col font-jakarta">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ViewCounter id={news.id} />

      <Navbar />

      {/* Dark Fleava Article Hero */}
      <section className="w-full bg-[#0a0a0a] pt-28 sm:pt-40 lg:pt-44 pb-12 sm:pb-20 px-5 sm:px-10 lg:px-16 border-b border-white/10">
        <div className="max-w-[1160px] mx-auto">
          <div className="flex flex-wrap items-center gap-4 text-[11px] sm:text-[12px] uppercase tracking-[0.22em] text-white/50 mb-8">
            <a href="/news" className="text-[#00b4d8] hover:text-white transition-colors">
              ← Journal
            </a>
            <span>/</span>
            <span>{publishDate}</span>
            <span>/</span>
            <span>{readingTime} min read</span>
          </div>

          <h1 className="text-[clamp(1.75rem,5vw,4.2rem)] font-light tracking-[-0.035em] leading-[1.12] sm:leading-[1.08] text-white max-w-4xl break-words">
            {news.title}
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-[13px] text-white/55 font-light">
            <span>By {news.author || "TubaTechno"}</span>
            <span>·</span>
            <span>{(news.views || 0) + 1} views</span>
          </div>
        </div>
      </section>

      {/* Cream Fleava Editorial Body */}
      <article className="w-full bg-[#f4f1ec] text-[#141414] px-5 sm:px-10 lg:px-16 py-12 sm:py-24">
        <div className="max-w-[1160px] mx-auto">
          <div className="w-full aspect-[16/9] max-h-[560px] overflow-hidden bg-[#e2dfd8] mb-14 sm:mb-20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imgSrc}
              alt={news.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="max-w-[760px] mx-auto">
            {news.project_url && (
              <div className="mb-10 pb-8 border-b border-[#141414]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10.5px] uppercase tracking-[0.22em] text-[#141414]/50 block mb-1">
                    / Live Project
                  </span>
                  <span className="text-[15px] font-medium text-[#141414]">
                    {news.project_url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </span>
                </div>
                <a
                  href={news.project_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-[13px] font-medium text-[#141414] group w-fit"
                >
                  <span className="border-b border-[#141414]/35 group-hover:border-[#0077b6] pb-0.5 transition-colors">
                    Kunjungi Website
                  </span>
                  <span className="w-10 h-10 rounded-full border border-[#141414]/30 group-hover:bg-[#141414] group-hover:text-white flex items-center justify-center transition-all duration-300">
                    ↗
                  </span>
                </a>
              </div>
            )}

            <p className="text-[16.5px] sm:text-[18.5px] leading-[1.85] text-[#141414]/82 font-light whitespace-pre-line">
              {news.content}
            </p>

            {keywordsArray.length > 0 && (
              <div className="mt-14 pt-8 border-t border-[#141414]/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] uppercase tracking-[0.18em] text-[#141414]/55">
                {keywordsArray.map((keyword, i) => (
                  <span key={i}>#{keyword}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      </article>

      {/* More Stories Strip */}
      {otherNewsList.length > 0 && (
        <section className="w-full bg-[#e9e8e4] text-[#141414] px-5 sm:px-10 lg:px-16 py-16 sm:py-28">
          <div className="max-w-[1160px] mx-auto">
            <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.24em] text-[#141414]/55 mb-10">
              / More Stories
            </p>
            <div className="border-t border-[#141414]/15">
              {otherNewsList.slice(0, 4).map((item, idx) => (
                <a
                  key={item.id}
                  href={`/news/${item.slug}`}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-7 border-b border-[#141414]/15 transition-colors hover:border-[#141414]/40"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-[11px] font-medium tracking-[0.16em] text-[#0077b6]">
                      0{idx + 1}
                    </span>
                    <h3 className="text-[clamp(1.2rem,2vw,1.65rem)] font-light tracking-[-0.02em] text-[#141414] group-hover:translate-x-1.5 transition-transform">
                      {item.title}
                    </h3>
                  </div>
                  <span className="text-[12px] uppercase tracking-[0.16em] text-[#141414]/50 group-hover:text-[#0077b6] whitespace-nowrap">
                    Read →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
