import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { DM_Serif_Display } from "next/font/google";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://darnish-sivaraj.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "S Darnish — Robotics, Computer Vision & Embedded Hardware",
    template: "%s · S Darnish",
  },
  description:
    "Engineering portfolio of S Darnish (Darnish Sivaraj, @IZUMI-Xprime) — Robotics and Automation Engineering at PSG College of Technology, ZF Wind Power & Perfect Dies intern, Aakruti 2026 MASR National Semi-Finalist, YOLOv8/MegaDetector UAVs, Wildlife Sentinel, and 20A 6S custom PCBs.",
  keywords: [
    "S Darnish",
    "Darnish Sivaraj",
    "IZUMI-Xprime",
    "Robotics and Automation",
    "PSG College of Technology",
    "ZF Wind Power",
    "Aakruti 2026",
    "Wildlife Sentinel",
    "YOLOv8",
    "MegaDetector",
    "ESP32",
    "20A 6S ESC",
  ],
  authors: [{ name: "S Darnish", url: "https://www.linkedin.com/in/darnish-sivaraj-395199242/" }],
  creator: "S Darnish",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "S Darnish — Robotics, Computer Vision & Embedded Hardware",
    description:
      "End-to-end robotic systems: outdoor flight-tested hexacopter surveillance, 20A 6S custom PCBs, Wildlife Sentinel CUDA tracking, and coupled serial mechanisms.",
    siteName: "S Darnish — Engineering Portfolio",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${dmSerifDisplay.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#f0efe9] text-[#202522] flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[100] focus:bg-[#202522] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#fafaf7]"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
