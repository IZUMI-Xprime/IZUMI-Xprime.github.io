import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://darnish-sivaraj.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "S Darnish (Darnish Sivaraj) — 3D Robotics & AI Engineering Portfolio",
    template: "%s · S Darnish",
  },
  description:
    "Interactive 3D career portfolio of S Darnish (Darnish Sivaraj, @IZUMI-Xprime) — Robotics and Automation Engineering at PSG College of Technology, ZF Wind Power & Perfect Dies intern, Aakruti 2026 MASR National Semi-Finalist, YOLOv8/MegaDetector UAVs, Wildlife Sentinel, and 20A 6S custom PCBs.",
  keywords: [
    "Darnish Sivaraj",
    "S. Darnish",
    "IZUMI-Xprime",
    "Robotics and Automation",
    "PSG College of Technology",
    "PSG Polytechnic College",
    "AeroBOS",
    "Wildlife Sentinel",
    "OpenCV 5",
    "AWS Graviton",
    "YOLOv8",
    "ROS 2",
    "UAV",
    "Embedded Systems",
    "PCB Design",
    "3D Portfolio",
  ],
  authors: [{ name: "Darnish Sivaraj", url: "https://www.linkedin.com/in/darnish-sivaraj-395199242/" }],
  creator: "Darnish Sivaraj",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Darnish Sivaraj — 3D Robotics & AI Engineering Portfolio",
    description:
      "Interactive 3D career portfolio: AeroBOS Schlieren optical gas imaging, Wildlife Sentinel, AWS Bedrock/IoT agents, ROS 2 autonomy, UAVs, and custom flight controllers.",
    siteName: "Darnish Sivaraj — 3D Engineering Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Darnish Sivaraj — 3D Robotics & AI Engineering Portfolio",
    description: "Robotics × Computer Vision × AWS Agentic AI × Embedded Hardware in interactive 3D.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#05070d] text-[#f5f7fa] flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#38e1ff] focus:px-4 focus:py-2 focus:text-sm focus:text-black"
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
