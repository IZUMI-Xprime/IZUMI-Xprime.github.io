"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Expand, X, ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "@/data/projects";

export function ShowcaseReel() {
  const hexa = projects.find((p) => p.slug === "autonomous-hexacopter");
  const mono = projects.find((p) => p.slug === "monocopter");
  const wildlife = projects.find((p) => p.slug === "wildlife-sentinel");

  const [lightbox, setLightbox] = useState<{
    photos: { src: string; title: string; caption: string; tag: string; surface?: "photo" | "studio" }[];
    idx: number;
  } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight")
        setLightbox((lb) => (lb ? { ...lb, idx: (lb.idx + 1) % lb.photos.length } : null));
      if (e.key === "ArrowLeft")
        setLightbox((lb) =>
          lb ? { ...lb, idx: (lb.idx - 1 + lb.photos.length) % lb.photos.length } : null
        );
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  const openGallery = (
    photos: { src: string; title: string; caption: string; tag: string; surface?: "photo" | "studio" }[],
    idx: number
  ) => {
    setLightbox({ photos, idx });
  };

  return (
    <section id="hardware" className="hairline-t bg-[#f5f3ee] py-24 md:py-32">
      <div className="mx-auto max-w-6xl space-y-24 px-5 md:px-10">
        {/* Intro */}
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#646b67]">
            02 / Hardware &amp; Field Evidence
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal tracking-[-0.025em] text-[#202522] sm:text-4xl md:text-5xl">
            Real flight footage, <span className="font-editorial italic font-normal text-[#315c9b]">custom PCBs,</span> and live tracking.
          </h2>
        </div>

        {/* 1. Hexacopter Flight Test + Contact Sheet */}
        {hexa?.media && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#d8dad4] pb-4">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#315c9b]">A / FIELD FLIGHT TEST</span>
                <h3 className="mt-1 text-2xl font-medium tracking-tight text-[#202522]">
                  ESM550 Forest Surveillance Hexacopter
                </h3>
              </div>
              <Link
                href="/projects/autonomous-hexacopter"
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#646b67] transition hover:text-[#202522]"
              >
                Full Specifications <ArrowUpRight size={13} />
              </Link>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
              <div className="hairline overflow-hidden bg-black">
                <video
                  src={hexa.media.video!.src}
                  poster={hexa.media.video!.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full object-contain"
                />
              </div>

              <div className="flex flex-col justify-between space-y-6">
                <p className="text-sm leading-relaxed text-[#58605c]">
                  {hexa.media.video!.caption} Runs ArduCopter avionics on vibration-damped mounts with GPS 7M,
                  YCRC telemetry, FlySky FS-i6 control, and an underside SG90 servo-tilted ESP32-CAM streaming
                  to YOLOv8 + MegaDetector.
                </p>

                <dl className="hairline-t divide-y divide-[#d8dad4] font-mono text-xs">
                  {[
                    ["AIRFRAME", "ESM550 (Red / White / Carbon)"],
                    ["AVIONICS", "ArduCopter · GPS 7M · YCRC"],
                    ["VISION", "ESP32-CAM + YOLOv8 + MegaDetector"],
                    ["RC LINK", "FlySky FS-i6 / FS-iA6B"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-2.5">
                      <dt className="text-[#646b67]">{k}</dt>
                      <dd className="text-right text-[#202522]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* 4-photo editorial contact strip */}
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {hexa.media.photos.slice(0, 4).map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => openGallery(hexa.media!.photos, idx)}
                  className="group hairline relative aspect-[4/3] overflow-hidden bg-[#fafaf7] text-left"
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover brightness-90 transition duration-500 group-hover:scale-105 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#f0efe9]/85 via-transparent to-transparent" />
                  <span className="absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                    <Expand size={12} />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-3">
                    <p className="font-mono text-[9px] tracking-widest text-[#315c9b]">{photo.tag}</p>
                    <p className="mt-0.5 truncate text-xs font-medium text-[#202522]">{photo.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 2. Monocopter 20A 6S FC-ESC Custom PCB Studio */}
        {mono?.media && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#d8dad4] pb-4">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#315c9b]">B / CUSTOM POWER &amp; AVIONICS PCB</span>
                <h3 className="mt-1 text-2xl font-medium tracking-tight text-[#202522]">
                  Monocopter FC + Integrated 20A (Up to 6S) Brushless ESC
                </h3>
              </div>
              <Link
                href="/projects/monocopter"
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#646b67] transition hover:text-[#202522]"
              >
                Full Schematic Breakdown <ArrowUpRight size={13} />
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {mono.media.photos.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => openGallery(mono.media!.photos, idx)}
                  className="group hairline relative aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_50%_42%,rgba(32,37,34,0.06),#f0efe9_74%)] text-left transition hover:border-[#c3c6bd]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain p-5 pb-16 transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#f0efe9] via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-mono text-[9px] tracking-widest text-[#315c9b]">{photo.tag}</p>
                    <p className="mt-0.5 truncate text-sm font-medium text-[#202522]">{photo.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 3. Wildlife Sentinel Segmentation & Tracking Reel */}
        {wildlife?.media?.video && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#d8dad4] pb-4">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#315c9b]">C / COMPUTER VISION PIPELINE</span>
                <h3 className="mt-1 text-2xl font-medium tracking-tight text-[#202522]">
                  Wildlife Sentinel — Local YOLOv8n-Seg &amp; Cython ByteTrack
                </h3>
              </div>
              <a
                href="https://github.com/IZUMI-Xprime/image-recognition"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#646b67] transition hover:text-[#202522]"
              >
                github.com/IZUMI-Xprime/image-recognition <ArrowUpRight size={13} />
              </a>
            </div>

            <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
              <div className="flex flex-col justify-between space-y-6">
                <p className="text-sm leading-relaxed text-[#58605c]">
                  {wildlife.media.video.caption} Built 100% locally in Python, Flask 3.x, PyTorch CUDA, and a
                  C-compiled Cython IoU kernel (`tracker_cy.pyx`) with Matplotlib mask density heatmaps and
                  Telegram + SMTP alerting.
                </p>
                <dl className="hairline-t divide-y divide-[#d8dad4] font-mono text-xs">
                  {[
                    ["SEGMENTATION", "YOLOv8n-seg Polygon Masks"],
                    ["TRACKING", "ByteTrack + Cython IoU Kernel"],
                    ["CONCURRENCY", "Dual Independent CUDA Models"],
                    ["ALERTING", "Flask 3.x + Telegram + SMTP"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-2.5">
                      <dt className="text-[#646b67]">{k}</dt>
                      <dd className="text-right text-[#202522]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="hairline overflow-hidden bg-black">
                <video
                  src={wildlife.media.video.src}
                  poster={wildlife.media.video.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full object-contain"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Minimalist Fullscreen Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#f0efe9]/96 p-5 backdrop-blur-xl"
          onClick={() => setLightbox(null)}
        >
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="text-[#315c9b]">{lightbox.photos[lightbox.idx].tag}</span>
              <span className="text-[#646b67]">
                {String(lightbox.idx + 1).padStart(2, "0")} / {String(lightbox.photos.length).padStart(2, "0")}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
              className="grid h-9 w-9 place-items-center rounded-[2px] border border-[#d8dad4] text-[#202522]"
            >
              <X size={16} />
            </button>
          </div>

          <div
            className="relative mx-auto my-4 h-[62vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox.photos[lightbox.idx].src}
              alt={lightbox.photos[lightbox.idx].title}
              fill
              sizes="90vw"
              className="object-contain"
            />
            {lightbox.photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((lb) =>
                      lb ? { ...lb, idx: (lb.idx - 1 + lb.photos.length) % lb.photos.length } : null
                    )
                  }
                  aria-label="Previous"
                  className="absolute left-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-[2px] border border-[#d8dad4] bg-black/70 text-white"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((lb) => (lb ? { ...lb, idx: (lb.idx + 1) % lb.photos.length } : null))
                  }
                  aria-label="Next"
                  className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-[2px] border border-[#d8dad4] bg-black/70 text-white"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          <div
            className="mx-auto w-full max-w-5xl border-t border-[#d8dad4] pt-3"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm font-medium text-[#202522]">{lightbox.photos[lightbox.idx].title}</p>
            <p className="mt-1 text-xs text-[#646b67]">{lightbox.photos[lightbox.idx].caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
