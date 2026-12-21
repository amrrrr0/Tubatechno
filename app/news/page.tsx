import styles from "@/styles/style";
import { Navbar, Footer, News } from "@/components";
import ScrollReveal from "@/components/ScrollReveal";
import { getApiUrl } from "@/utils/api";
import { staticNews } from "@/constants/staticData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tubatechno",
  description: "Pantau wawasan industri, solusi IoT, dan rilis teknologi terbaru dari tim TubaTechno. Dapatkan wawasan teknologi berkualitas.",
  keywords: "tubatechno, berita teknologi, iot indonesia, software house surakarta, umpk",
  alternates: {
    canonical: "/news",
  },
  openGraph: {
    title: "Tubatechno",
    description: "Pantau wawasan industri, solusi IoT, dan rilis teknologi terbaru dari tim TubaTechno.",
    type: "website",
    url: "/news",
    siteName: "Tubatechno",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tubatechno",
    description: "Pantau wawasan industri, solusi IoT, dan rilis teknologi terbaru dari tim TubaTechno.",
  }
};

async function getPublishedNews() {
  try {
    const res = await fetch(getApiUrl("/api/news?status=published"), {
      next: { revalidate: 60 }
    });
    const data = await res.json();
    return (data.success && Array.isArray(data.data) && data.data.length > 0) ? data.data : staticNews;
  } catch (err) {
    console.error("Gagal mengambil berita di server:", err);
    return staticNews;
  }
}

export default async function NewsPage() {
  const initialNews = await getPublishedNews();

  return (
    <main className="motion-page bg-[#f4f1ec] text-[#141414] w-full overflow-hidden min-h-screen flex flex-col justify-between font-jakarta">
      <Navbar />

      <div className="w-full bg-[#0a0a0a] pt-[72px] sm:pt-[88px] pb-14 sm:pb-18 px-6 sm:px-10 lg:px-16 text-[#e7e4de]">
        <div className="max-w-[1320px] mx-auto">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#00b4d8] mb-4">
            / Journal &amp; Insight
          </p>
          <h1 className="text-[clamp(2.2rem,5vw,4.2rem)] font-light tracking-[-0.035em] leading-[1.08] text-white">
            Stories &amp; Technology.
          </h1>
        </div>
      </div>

      <div className={`${styles.paddingX} flex-1 py-10 sm:py-14`}>
        <div className={`${styles.boxWidth} mx-auto`}>
          <ScrollReveal>
            <div className="mb-6">
              <a
                href="/"
                className="inline-flex items-center gap-2 font-jakarta font-semibold text-[13px] text-[#141414]/65 hover:text-[#0077b6] transition-colors group"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                  className="group-hover:-translate-x-1 transition-transform">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                Kembali ke Beranda
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <News isDashboard={false} initialNews={initialNews} />
          </ScrollReveal>
        </div>
      </div>

      {/* Full-Bleed Edge-to-Edge Footer */}
      <div className="w-full mt-auto relative z-10">
        <Footer />
      </div>
    </main>
  );
}
