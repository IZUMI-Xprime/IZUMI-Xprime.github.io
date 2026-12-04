"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  Film,
  Play,
  X,
} from "lucide-react";
import type { ProjectMedia } from "@/data/projects";

export function ProjectMediaShowcase({
  media,
  accent,
  projectTitle,
  initialLightboxIndex = null,
}: {
  media: ProjectMedia;
  accent: string;
  projectTitle: string;
  initialLightboxIndex?: number | null;
}) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(initialLightboxIndex);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [lightSchematic, setLightSchematic] = useState(false);

  const photos = media.photos;
  const activePhoto = lightboxIdx !== null ? photos[lightboxIdx] : null;
  const isAllStudio = photos.length > 0 && photos.every((p) => p.surface === "studio");

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((i) => (i === null ? 0 : (i + 1) % photos.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) => (i === null ? 0 : (i - 1 + photos.length) % photos.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIdx, photos.length]);

  return (
    <div className="space-y-6">
      {/* 1. Cinematic Flight Video Theater */}
      {media.video && (
        <div className="relative overflow-hidden rounded-2xl border border-[#1a2436] bg-[#050810] shadow-[0_24px_80px_-28px_rgba(79,124,255,0.28)]">
          {/* Top HUD header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#162032] bg-[#070b14]/95 px-4 py-2.5">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#cbd5e1]">
              <span className="anim-pulse-dot h-2 w-2 rounded-full bg-rose-400" aria-hidden="true" />
              <span>
                {media.video.tag ?? "VIDEO.REC"} {"//"} {media.video.title.toUpperCase()}
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#64748b]">
              <Film size={12} style={{ color: accent }} />
              <span>DURATION {media.video.duration}</span>
            </div>
          </div>

          {/* Video container with subtle corner reticles */}
          <div className="relative aspect-video w-full bg-black">
            <video
              src={media.video.src}
              poster={media.video.poster}
              controls
              playsInline
              preload="metadata"
              onPlay={() => setVideoPlaying(true)}
              onPause={() => setVideoPlaying(false)}
              className="h-full w-full object-contain"
            />

            {!videoPlaying && (
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050810]/75 via-transparent to-[#050810]/25"
                aria-hidden="true"
              />
            )}

            {/* Aesthetic corner HUD brackets */}
            <div className="pointer-events-none absolute inset-3" aria-hidden="true">
              <span
                className="absolute left-0 top-0 h-4 w-4 border-l-2 border-t-2"
                style={{ borderColor: `${accent}99` }}
              />
              <span
                className="absolute right-0 top-0 h-4 w-4 border-r-2 border-t-2"
                style={{ borderColor: `${accent}99` }}
              />
              <span
                className="absolute bottom-8 left-0 h-4 w-4 border-b-2 border-l-2"
                style={{ borderColor: `${accent}99` }}
              />
              <span
                className="absolute bottom-8 right-0 h-4 w-4 border-b-2 border-r-2"
                style={{ borderColor: `${accent}99` }}
              />
            </div>

            {!videoPlaying && (
              <div className="pointer-events-none absolute left-5 top-5 hidden items-center gap-2 rounded-full border border-white/15 bg-[#050810]/75 px-3 py-1 font-mono text-[10px] tracking-widest text-[#e2e8f0] backdrop-blur sm:inline-flex">
                <Play size={11} style={{ color: accent }} /> CLICK PLAYER TO STREAM DEMO
              </div>
            )}
          </div>

          {/* Bottom telemetry caption */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#162032] bg-[#070b14] px-4 py-3">
            <p className="text-[13px] leading-relaxed text-[#94a3b8]">{media.video.caption}</p>
            {media.video.specLine && (
              <span className="shrink-0 font-mono text-[10px] tracking-[0.2em]" style={{ color: accent }}>
                {media.video.specLine}
              </span>
            )}
          </div>
        </div>
      )}

      {/* 2. Dark Editorial Hardware / PCB Bento Grid */}
      {photos.length > 0 && (
        <div>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#94a3b8]">
              <Camera size={14} style={{ color: accent }} />
              <span>
                {media.galleryLabel
                  ? `${media.galleryLabel} (${photos.length} ${isAllStudio ? "VIEWS" : "SHOTS"})`
                  : isAllStudio
                  ? `3D PCB RENDERS & SCHEMATIC (${photos.length} VIEWS)`
                  : `MEDIA GALLERY (${photos.length} SHOTS)`}
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-wider text-[#64748b]">
              CLICK ANY FRAME TO INSPECT
            </span>
          </div>

          <div className={isAllStudio ? "grid gap-3 md:grid-cols-2" : "grid gap-3 md:grid-cols-3"}>
            {photos.map((photo, idx) => {
              const isStudio = photo.surface === "studio";
              const isHero = isAllStudio ? idx === photos.length - 1 && photos.length % 2 === 1 : idx === 0;
              return (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`group relative overflow-hidden rounded-2xl border border-[#1a2436] bg-[#050810] text-left transition hover:border-[#38e1ff]/45 ${
                    isAllStudio
                      ? isHero
                        ? "aspect-[16/10] md:col-span-2"
                        : "aspect-[4/3]"
                      : isHero
                      ? "aspect-[16/11] md:col-span-2 md:row-span-2 md:aspect-auto md:min-h-[380px]"
                      : "aspect-[4/3]"
                  }`}
                >
                  {isStudio && (
                    <div
                      className="bg-blueprint-faint absolute inset-0"
                      style={{
                        backgroundImage: `radial-gradient(circle at 50% 42%, ${accent}22, rgba(5, 8, 16, 0.96) 72%)`,
                      }}
                      aria-hidden="true"
                    />
                  )}

                  <Image
                    src={photo.src}
                    alt={`${projectTitle} — ${photo.title}`}
                    fill
                    sizes={isHero ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 45vw"}
                    className={
                      isStudio
                        ? "object-contain p-5 pb-20 drop-shadow-[0_24px_40px_rgba(0,0,0,0.92)] transition duration-700 group-hover:scale-[1.03]"
                        : "object-cover brightness-[0.92] contrast-[1.06] saturate-[1.06] transition duration-700 group-hover:scale-[1.04] group-hover:brightness-100"
                    }
                  />

                  {/* Cinematic dark obsidian vignette */}
                  <div
                    className={`absolute inset-0 transition-opacity ${
                      isStudio
                        ? "bg-gradient-to-t from-[#04060c] via-[#04060c]/30 to-transparent"
                        : "bg-gradient-to-t from-[#04060c] via-[#04060c]/25 to-transparent opacity-90 group-hover:opacity-80"
                    }`}
                    aria-hidden="true"
                  />

                  {/* Top badge + expand hint */}
                  <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span
                      className="rounded-full border px-2.5 py-0.5 font-mono text-[9px] tracking-[0.18em] backdrop-blur-md"
                      style={{
                        borderColor: `${accent}55`,
                        background: "rgba(5, 8, 16, 0.82)",
                        color: accent,
                      }}
                    >
                      {photo.tag}
                    </span>
                    <span className="grid h-7 w-7 place-items-center rounded-lg border border-white/10 bg-[#050810]/70 text-[#cbd5e1] opacity-0 backdrop-blur transition group-hover:opacity-100">
                      <Expand size={13} />
                    </span>
                  </div>

                  {/* Bottom caption */}
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-[14px] font-semibold tracking-tight text-[#f5f7fa]">
                      {photo.title}
                    </p>
                    <p
                      className={`mt-1 text-[12px] leading-relaxed text-[#94a3b8] ${
                        isHero ? "line-clamp-2 max-w-2xl" : "line-clamp-2"
                      }`}
                    >
                      {photo.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Fullscreen Dark Lightbox */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Hardware photo viewer: ${activePhoto.title}`}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#03050a]/95 p-4 backdrop-blur-xl sm:p-6"
          onClick={() => setLightboxIdx(null)}
        >
          {/* Top bar */}
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span
                className="rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.2em]"
                style={{ borderColor: `${accent}55`, color: accent, background: `${accent}14` }}
              >
                {activePhoto.tag}
              </span>
              <span className="font-mono text-xs text-[#94a3b8]">
                {String(lightboxIdx + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </span>
              {activePhoto.src.endsWith("schematic-dark.png") && (
                <button
                  type="button"
                  onClick={() => setLightSchematic((v) => !v)}
                  className="rounded-lg border border-[#1e293b] bg-[#0a0f1a] px-2.5 py-1 font-mono text-[10px] text-[#cbd5e1] transition hover:border-[#38e1ff]/45"
                >
                  {lightSchematic ? "Dark CAD Mode" : "Original Sheet"}
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo viewer"
              className="grid h-10 w-10 place-items-center rounded-xl border border-[#1e293b] bg-[#0a0f1a] text-[#cbd5e1] transition hover:border-[#38e1ff]/45 hover:text-[#f5f7fa]"
            >
              <X size={18} />
            </button>
          </div>

          {/* Main Image Stage */}
          <div
            className="relative mx-auto my-3 flex w-full max-w-5xl flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[56vh] w-full overflow-hidden rounded-2xl border border-[#1a2436] bg-[#050810] sm:h-[64vh]">
              <Image
                src={
                  activePhoto.src.endsWith("schematic-dark.png") && lightSchematic
                    ? "/media/monocopter/schematic-light.png"
                    : activePhoto.src
                }
                alt={activePhoto.title}
                fill
                sizes="90vw"
                className={`object-contain p-3 ${
                  activePhoto.src.endsWith("schematic-dark.png") && lightSchematic ? "bg-[#fcfbf7]" : ""
                }`}
                priority
              />
            </div>

            <button
              type="button"
              onClick={() => setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length)}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[#1e293b] bg-[#070b14]/85 text-[#f5f7fa] backdrop-blur transition hover:border-[#38e1ff]/50"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => setLightboxIdx((lightboxIdx + 1) % photos.length)}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[#1e293b] bg-[#070b14]/85 text-[#f5f7fa] backdrop-blur transition hover:border-[#38e1ff]/50"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Caption & Filmstrip */}
          <div
            className="mx-auto w-full max-w-5xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-xl border border-[#1a2436] bg-[#080c16]/90 px-4 py-3">
              <p className="text-sm font-semibold text-[#f5f7fa]">{activePhoto.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#94a3b8]">{activePhoto.caption}</p>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {photos.map((p, idx) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition ${
                    idx === lightboxIdx
                      ? "border-[#38e1ff] ring-1 ring-[#38e1ff]/50"
                      : "border-[#1a2436] opacity-55 hover:opacity-90"
                  }`}
                >
                  <Image src={p.src} alt={p.title} fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
