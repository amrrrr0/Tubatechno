import styles from "@/styles/style";
import { Navbar, Pricing, Footer } from "@/components";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Tubatechno",
  description: "Daftar harga dan paket layanan pembuatan website kustom, penyewaan web siap pakai, aplikasi mobile, dan IT maintenance Tubatechno.",
};

const PricingPage = () => {
  return (
    <main id="pricing-page" className="motion-page bg-[#f4f1ec] text-[#141414] w-full min-h-screen flex flex-col relative overflow-hidden font-jakarta">
      {/* Dark Fleava-matching Top Band for Crisp White Navbar */}
      <div className="w-full bg-[#0a0a0a] pt-[72px] sm:pt-[88px] pb-14 sm:pb-18 px-6 sm:px-10 lg:px-16 text-[#e7e4de]">
        <div className="max-w-[1320px] mx-auto">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#00b4d8] mb-4">
            / Investment &amp; Packages
          </p>
          <h1 className="text-[clamp(2.2rem,5vw,4.2rem)] font-light tracking-[-0.035em] leading-[1.08] text-white">
            Paket Layanan &amp; Harga.
          </h1>
        </div>
      </div>

      {/* Global Fixed Navbar */}
      <Navbar />

      {/* Main Pricing Content */}
      <div className="w-full flex flex-col relative z-10 py-8 sm:py-12">
        <ScrollReveal>
          <Pricing />
        </ScrollReveal>
      </div>

      {/* Full-Bleed Edge-to-Edge Footer */}
      <div className="w-full mt-auto relative z-10">
        <Footer />
      </div>
    </main>
  );
};

export default PricingPage;
