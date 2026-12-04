"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { profile, LINKEDIN_URL, GITHUB_URL, GITHUB_USERNAME, EMAIL } from "@/data/profile";
import { RESUME_PDF_PATH, RESUME_PDF_FILENAME } from "@/lib/utils";

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-[#d8dad4] bg-[#f0efe9] pb-16 pt-28 md:pb-24 md:pt-32"
    >
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 md:px-10 lg:grid-cols-[1.22fr_0.78fr] lg:items-start lg:gap-16">
        {/* Editorial copy column */}
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#58605c]"
          >
            <span className="h-[7px] w-[7px] bg-[#315c9b]" aria-hidden="true" />
            Robotics · Computer Vision · Embedded Hardware
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-6 font-serif text-[clamp(3rem,7.4vw,5.1rem)] font-normal leading-[0.9] tracking-[-0.035em] text-[#202522]"
          >
            Darnish
            <br />
            <span className="italic text-[#315c9b]">Sivaraj</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-7 max-w-[46ch] text-[1.1rem] leading-[1.55] tracking-[-0.005em] text-[#202522] md:text-[1.22rem]"
          >
            {profile.headline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-4 max-w-[58ch] text-[14.5px] leading-[1.75] text-[#58605c]"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center gap-2.5"
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 bg-[#202522] px-5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#f7f6f1] transition hover:bg-[#315c9b]"
            >
              Explore selected work <ArrowDownRight size={14} aria-hidden="true" />
            </a>
            <a
              href={RESUME_PDF_PATH}
              download={RESUME_PDF_FILENAME}
              className="inline-flex items-center gap-2 border border-[#c3c6bd] bg-transparent px-5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#202522] transition hover:border-[#202522]"
            >
              <Download size={13} aria-hidden="true" /> Resume PDF
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-transparent px-2 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#58605c] underline decoration-[#315c9b] underline-offset-4 transition hover:text-[#202522]"
            >
              Contact <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="mt-9 max-w-[62ch] border-t border-[#d8dad4] pt-4 font-mono text-[9.5px] uppercase leading-[1.9] tracking-[0.07em] text-[#646b67]"
          >
            <span className="mr-2 text-[#315c9b]">On the bench</span>
            ESM550 hexacopter flight envelope · 20A 6S FC-ESC PCB bring-up · Wildlife Sentinel
            tracking
          </motion.p>
        </div>

        {/* Mounted plate: 3D hardware studio behind drafting ticks */}
        <motion.figure
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="w-full lg:justify-self-end"
          style={{ maxWidth: 400 }}
        >
          <div className="drafting-frame border border-[#c3c6bd] bg-[#fafaf7] p-2.5">
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#e2e0d8] bg-[#f5f3ee]">
              {profile.portrait ? (
                <Image
                  src={profile.portrait}
                  alt={`${profile.fullName} — portrait`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="font-serif text-[104px] leading-none tracking-[-0.04em] text-[#c3c6bd]">
                    {profile.initials}
                  </span>
                </div>
              )}
            </div>
          </div>
          <figcaption className="mt-3 flex items-start justify-between gap-4 font-mono text-[9.5px] uppercase leading-[1.8] tracking-[0.08em] text-[#646b67]">
            <span>Plate 01 — portrait</span>
            <span className="text-right text-[#315c9b]">ESM550 · 20A 6S · MASR</span>
          </figcaption>
          <p className="mt-4 border-t border-[#d8dad4] pt-3 text-[12px] leading-relaxed text-[#58605c]">
            {profile.educationShort} · {profile.location}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#646b67]">
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="transition hover:text-[#202522]">
              LinkedIn ↗
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="transition hover:text-[#202522]">
              @{GITHUB_USERNAME} ↗
            </a>
            <a href={`mailto:${EMAIL}`} className="transition hover:text-[#202522]">
              Email
            </a>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
