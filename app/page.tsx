import { Navbar, Business, Footer } from "@/components";
import Hero from "@/components/sections/Hero";
import FleavaIntro from "@/components/sections/FleavaIntro";
import FleavaRecognition from "@/components/sections/FleavaRecognition";
import FleavaJournal from "@/components/sections/FleavaJournal";
import FleavaCursor from "@/components/ui/FleavaCursor";

const Home = () => {
  return (
    <main className="bg-[#0a0a0a] text-[#e7e4de] w-full overflow-x-clip min-h-screen relative font-jakarta">
      {/* Fleava Custom Magnetic Cursor (Desktop) */}
      <FleavaCursor />

      {/* Minimal Fixed Header + Fullscreen Dark Overlay Menu */}
      <Navbar />

      {/* 1. Full-Viewport Dark Slideshow Hero */}
      <Hero />

      {/* 2. Cream Editorial Introduction */}
      <FleavaIntro />

      {/* 3. Signature Interactive Expertise Hover List */}
      <Business />

      {/* 4. Light-Grey Industry Standards & Real Metrics */}
      <FleavaRecognition />

      {/* 5. Dark Featured Stories / Journal List */}
      <FleavaJournal />

      {/* 6. Monumental Dark "Let's Talk." Footer */}
      <Footer />
    </main>
  );
};

export default Home;
