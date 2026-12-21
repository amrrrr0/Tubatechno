import "@/styles/globals.css";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import ScrollToTop from "@/components/ScrollToTop";
import AdminFloatingBar from "@/components/AdminFloatingBar";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TubaTechno Indonesia",
  description: "TubaTechno Indonesia adalah studio software developer dan rekayasa digital independen di Surakarta.",
  icons: {
    icon: [
      { url: "/favicon.png?v=20261221-2", type: "image/png" },
      { url: "/assets/brand/logo.png?v=20261221-2", type: "image/png" },
    ],
    shortcut: "/favicon.png?v=20261221-2",
    apple: "/assets/brand/logo.png?v=20261221-2",
  },
};

const RootLayout = ({ children }: { children: React.ReactNode; }) => {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <head>
        <title>TubaTechno Indonesia</title>
        <link rel="icon" type="image/png" href="/favicon.png?v=20261221-2" />
        <link rel="shortcut icon" type="image/png" href="/favicon.png?v=20261221-2" />
        <link rel="apple-touch-icon" href="/assets/brand/logo.png?v=20261221-2" />
      </head>
      <body className="font-sans bg-[#0a0a0a] text-[#e7e4de] antialiased selection:bg-[#00b4d8] selection:text-white overflow-x-hidden">
        <ScrollToTop />
        <AdminFloatingBar />
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
