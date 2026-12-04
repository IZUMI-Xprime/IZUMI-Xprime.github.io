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
    <div className="space-y-8">
      {/* 1. Studio Video Player */}
      {media.video && (
        <div className="relative overflow-hidden border border-[#d8dad4] bg-[#f0efe9]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d8dad4] bg-[#fafaf7] px-4 py-2.5">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#202522]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#315c9b]" aria-hidden="true" />
              <span>
                {media.video.tag ?? "VIDEO.REC"} {"//"} {media.video.title.toUpperCase()}
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#646b67]">
              <Film size={12} style={{ color: accent }} />
              <span>DURATION {media.video.duration}</span>
            </div>
          </div>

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
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#f0efe9]/70 via-transparent to-[#f0efe9]/20"
                aria-hidden="true"
              />
            )}

            {!videoPlaying && (
              <div className="pointer-events-none absolute left-4 top-4 hidden items-center gap-2 border border-[#d8dad4] bg-[#f0efe9]/85 px-3 py-1 font-mono text-[10px] tracking-widest text-[#202522] backdrop-blur sm:inline-flex">
                <Play size={11} className="text-[#315c9b]" /> CLICK PLAYER TO STREAM
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#d8dad4] bg-[#f5f3ee] px-4 py-3">
            <p className="text-[13px] leading-relaxed text-[#58605c]">{media.video.caption}</p>
            {media.video.specLine && (
              <span className="shrink-0 font-mono text-[10px] tracking-[0.2em] text-[#315c9b]">
                {media.video.specLine}
              </span>
            )}
          </div>
        </div>
      )}

      {/* 2. Dark Editorial Hardware / PCB Photo Archive */}
      {photos.length > 0 && (
        <div>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#58605c]">
              <Camera size={14} className="text-[#315c9b]" />
              <span>
                {media.galleryLabel
                  ? `${media.galleryLabel} (${photos.length} ${isAllStudio ? "Views" : "Shots"})`
                  : isAllStudio
                  ? `3D PCB Renders & Schematic (${photos.length} Views)`
                  : `Media Archive (${photos.length} Shots)`}
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#646b67]">
              Click frame to inspect
            </span>
          </div>

          <div className={isAllStudio ? "grid gap-4 md:grid-cols-2" : "grid gap-4 md:grid-cols-3"}>
            {photos.map((photo, idx) => {
              const isStudio = photo.surface === "studio";
              const isSheet = photo.src.includes("schematic");
              const isHero = isAllStudio ? idx === photos.length - 1 && photos.length % 2 === 1 : idx === 0;
              return (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`group relative overflow-hidden border border-[#d8dad4] bg-[#f5f3ee] text-left transition hover:border-[#315c9b]/50 ${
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
                      className="bg-architectural-grid absolute inset-0"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 50% 42%, rgba(49, 92, 155, 0.10), rgba(240, 239, 233, 0.96) 72%)",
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
                        ? `object-contain p-5 pb-20 transition duration-700 group-hover:scale-[1.03] ${
                            isSheet
                              ? "drop-shadow-[0_18px_32px_rgba(32,37,34,0.16)]"
                              : "drop-shadow-[0_24px_40px_rgba(0,0,0,0.9)]"
                          }`
                        : "object-cover brightness-[0.9] contrast-[1.05] transition duration-700 group-hover:scale-[1.03] group-hover:brightness-100"
                    }
                  />

                  <div
                    className={`absolute inset-0 transition-opacity ${
                      isStudio
                        ? "bg-gradient-to-t from-[#f0efe9] via-[#f0efe9]/25 to-transparent"
                        : "bg-gradient-to-t from-[#f0efe9] via-[#f0efe9]/25 to-transparent opacity-90 group-hover:opacity-75"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="border border-[#d8dad4] bg-[#f0efe9]/85 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#202522] backdrop-blur-md">
                      {photo.tag}
                    </span>
                    <span className="grid h-7 w-7 place-items-center border border-[#d8dad4] bg-[#f0efe9]/75 text-[#202522] opacity-0 backdrop-blur transition group-hover:opacity-100">
                      <Expand size={13} />
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-[14px] font-medium tracking-tight text-[#202522]">
                      {photo.title}
                    </p>
                    <p
                      className={`mt-1 text-[12px] leading-relaxed text-[#58605c] ${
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

      {/* 3. Fullscreen Studio Lightbox */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Hardware photo viewer: ${activePhoto.title}`}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#f0efe9]/95 p-4 backdrop-blur-xl sm:p-6"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="border border-[#315c9b]/50 bg-[#315c9b]/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-[#315c9b]">
                {activePhoto.tag}
              </span>
              <span className="font-mono text-xs text-[#58605c]">
                {String(lightboxIdx + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo viewer"
              className="grid h-10 w-10 place-items-center border border-[#d8dad4] bg-[#fafaf7] text-[#202522] transition hover:border-[#315c9b]/60"
            >
              <X size={18} />
            </button>
          </div>

          <div
            className="relative mx-auto my-3 flex w-full max-w-5xl flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[56vh] w-full overflow-hidden border border-[#d8dad4] bg-[#f5f3ee] sm:h-[64vh]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.title}
                fill
                sizes="90vw"
                className="object-contain p-3"
                priority
              />
            </div>

            <button
              type="button"
              onClick={() => setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center border border-[#d8dad4] bg-[#f0efe9]/85 text-[#202522] backdrop-blur transition hover:border-[#315c9b]/60"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => setLightboxIdx((lightboxIdx + 1) % photos.length)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center border border-[#d8dad4] bg-[#f0efe9]/85 text-[#202522] backdrop-blur transition hover:border-[#315c9b]/60"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div
            className="mx-auto w-full max-w-5xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border border-[#d8dad4] bg-[#fafaf7] px-4 py-3">
              <p className="text-sm font-medium text-[#202522]">{activePhoto.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#58605c]">{activePhoto.caption}</p>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {photos.map((p, idx) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`relative h-14 w-20 shrink-0 overflow-hidden border transition ${
                    idx === lightboxIdx
                      ? "border-[#315c9b]"
                      : "border-[#d8dad4] opacity-50 hover:opacity-90"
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
