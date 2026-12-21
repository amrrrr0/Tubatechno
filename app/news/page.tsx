import { Navbar, Footer, News } from "@/components";
import FleavaCursor from "@/components/ui/FleavaCursor";
import { getApiUrl } from "@/utils/api";
import { staticNews } from "@/constants/staticData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journal — TubaTechno Indonesia",
  description:
    "Pantau wawasan industri, solusi IoT, dan rilis teknologi terbaru dari tim TubaTechno Indonesia.",
  keywords: "tubatechno, berita teknologi, iot indonesia, software house surakarta",
  alternates: { canonical: "/news" },
};

async function getPublishedNews() {
  return staticNews;
}

export default async function NewsPage() {
  const initialNews = await getPublishedNews();

  return (
    <main className="bg-[#0a0a0a] text-[#e7e4de] w-full overflow-x-clip min-h-screen flex flex-col justify-between font-jakarta">
      <FleavaCursor />
      <Navbar />

      <section className="w-full bg-[#0a0a0a] pt-28 sm:pt-40 lg:pt-44 pb-14 sm:pb-24 px-5 sm:px-10 lg:px-16 border-b border-white/10">
        <div className="max-w-[1320px] mx-auto">
          <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.24em] text-[#00b4d8] mb-4 sm:mb-5">
            / Journal &amp; Insight
          </p>
          <h1 className="text-[clamp(2rem,6vw,5.4rem)] font-light tracking-[-0.035em] leading-[1.06] sm:leading-[1.04] text-white max-w-4xl">
            Stories &amp; Technology.
          </h1>
          <p className="mt-4 sm:mt-6 text-[14.5px] sm:text-[17px] text-white/55 font-light max-w-xl leading-[1.7]">
            Catatan rekayasa, wawasan produk digital, dan pembaruan terbaru dari studio kami di Surakarta.
          </p>
        </div>
      </section>

      <div className="w-full bg-[#f4f1ec] text-[#141414] flex-1 px-5 sm:px-10 lg:px-16 py-12 sm:py-24">
        <div className="max-w-[1320px] mx-auto">
          <News isDashboard={false} initialNews={initialNews} />
        </div>
      </div>

      <Footer />
    </main>
  );
}
