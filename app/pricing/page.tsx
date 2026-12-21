import { Navbar, Pricing, Footer } from "@/components";
import FleavaCursor from "@/components/ui/FleavaCursor";

export const metadata = {
  title: "Pricing — TubaTechno Indonesia",
  description:
    "Daftar harga dan paket layanan pembuatan website kustom, penyewaan web siap pakai, aplikasi mobile, dan IT maintenance TubaTechno Indonesia.",
};

const PricingPage = () => {
  return (
    <main className="bg-[#0a0a0a] text-[#e7e4de] w-full min-h-screen flex flex-col relative overflow-x-clip font-jakarta">
      <FleavaCursor />
      <Navbar />

      {/* Dark Fleava Editorial Hero Band */}
      <section className="w-full bg-[#0a0a0a] pt-36 sm:pt-44 pb-20 sm:pb-24 px-6 sm:px-10 lg:px-16 text-[#e7e4de] border-b border-white/10">
        <div className="max-w-[1320px] mx-auto">
          <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.24em] text-[#00b4d8] mb-5">
            / Investment &amp; Packages
          </p>
          <h1 className="text-[clamp(2.6rem,6vw,5.4rem)] font-light tracking-[-0.035em] leading-[1.04] text-white max-w-4xl">
            Paket Layanan &amp; Harga.
          </h1>
          <p className="mt-6 text-[15px] sm:text-[17px] text-white/55 font-light max-w-xl leading-[1.7]">
            Skema kerjasama yang jernih, terukur, dan dirancang mengikuti skala bisnis Anda — tanpa biaya tersembunyi.
          </p>
        </div>
      </section>

      <Pricing />

      <Footer />
    </main>
  );
};

export default PricingPage;
