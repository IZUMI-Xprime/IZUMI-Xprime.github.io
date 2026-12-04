"use client";

import { motion } from "framer-motion";
import { ArrowRight, Box, Download, Mail, MapPin, GraduationCap } from "lucide-react";
import { profile, LINKEDIN_URL, GITHUB_URL, GITHUB_USERNAME, EMAIL } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { RESUME_PDF_PATH, RESUME_PDF_FILENAME } from "@/lib/utils";
import { HeroStage3D } from "@/components/three/HeroStage3D";

const completedCount = projects.filter((p) => p.status === "completed").length;

export function Hero() {
  const techCount = skillCategories.reduce((n, c) => n + c.skills.length, 0);

  return (
    <section id="home" className="relative scroll-mt-20 overflow-hidden bg-[#05070d] pt-16" aria-label="Introduction">
      <div className="bg-blueprint absolute inset-0 opacity-75" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_65%_20%,rgba(56,225,255,0.14),transparent_70%),radial-gradient(ellipse_55%_45%_at_20%_80%,rgba(79,124,255,0.1),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center md:px-8 md:pb-24 md:pt-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 font-mono text-[11px] tracking-widest text-emerald-300"
          >
            <span className="anim-pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            SYS.ONLINE — {profile.availability.toUpperCase()}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="mt-6 font-mono text-xs tracking-[0.24em] text-[#38e1ff]"
          >
            3D CAREER PORTFOLIO · @{GITHUB_USERNAME}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="mt-3 text-4xl font-semibold tracking-tight text-[#f5f7fa] sm:text-5xl md:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="text-gradient mt-3 max-w-xl text-lg font-medium leading-snug tracking-tight md:text-xl"
          >
            {profile.headline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-[#94a3b8] md:text-[15.5px]"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#94a3b8]"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} className="text-[#38e1ff]" aria-hidden="true" /> {profile.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap size={14} className="text-[#38e1ff]" aria-hidden="true" /> {profile.educationShort}
            </span>
          </motion.div>

          {/* Honest derived counts */}
          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34 }}
            className="mt-6 grid max-w-md grid-cols-3 gap-2.5"
            aria-label="Portfolio at a glance"
          >
            {[
              [`${projects.length}`, "3D systems"],
              [`${completedCount} live`, "repos shipped"],
              [`${techCount}+`, "stack tools"],
            ].map(([v, l]) => (
              <div
                key={l}
                className="rounded-xl border border-[#1a2436] bg-[#0a0f1a]/90 px-3 py-2.5 text-center backdrop-blur"
              >
                <dt className="sr-only">{l}</dt>
                <dd className="font-mono text-[15px] text-[#f5f7fa]">{v}</dd>
                <dd className="mt-0.5 font-mono text-[10px] tracking-widest text-[#64748b]">{l.toUpperCase()}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38 }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <a
              href="#universe"
              className="inline-flex items-center gap-2 rounded-xl bg-[#38e1ff] px-5 py-3 text-sm font-semibold text-[#041018] shadow-[0_0_32px_rgba(56,225,255,0.28)] transition hover:bg-[#7dedff]"
            >
              <Box size={16} aria-hidden="true" /> 3D Career Helix
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-[#243248] bg-[#0a0f1a] px-5 py-3 text-sm font-medium text-[#f5f7fa] transition hover:border-[#38e1ff]/45 hover:bg-[#101828]"
            >
              Explore Systems <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href={RESUME_PDF_PATH}
              download={RESUME_PDF_FILENAME}
              className="inline-flex items-center gap-2 rounded-xl border border-[#1a2436] bg-[#070b13] px-4 py-3 text-sm font-medium text-[#cbd5e1] transition hover:border-[#38e1ff]/40 hover:text-[#f5f7fa]"
            >
              <Download size={15} aria-hidden="true" /> Resume <span className="font-mono text-[10px] text-[#64748b]">PDF</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 rounded-lg border border-[#1a2436] bg-[#0a0f1a] px-3 py-2 text-xs text-[#94a3b8] transition hover:border-[#38e1ff]/45 hover:text-[#38e1ff]"
            >
              <LinkedinIcon size={15} /> LinkedIn
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 rounded-lg border border-[#1a2436] bg-[#0a0f1a] px-3 py-2 text-xs text-[#94a3b8] transition hover:border-[#38e1ff]/45 hover:text-[#38e1ff]"
            >
              <GithubIcon size={15} /> @{GITHUB_USERNAME}
            </a>
            <a
              href={`mailto:${EMAIL}`}
              aria-label="Email"
              className="inline-flex items-center gap-2 rounded-lg border border-[#1a2436] bg-[#0a0f1a] px-3 py-2 text-xs text-[#94a3b8] transition hover:border-[#38e1ff]/45 hover:text-[#38e1ff]"
            >
              <Mail size={15} /> {EMAIL}
            </a>
          </motion.div>
        </div>

        {/* Right: Interactive 3D Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.2 }}
        >
          <HeroStage3D />
        </motion.div>
      </div>
    </section>
  );
}
