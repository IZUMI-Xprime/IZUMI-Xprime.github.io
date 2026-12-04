"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { projects, type Project, type ProjectDomain } from "@/data/projects";
import { SystemDiagram } from "./SystemDiagram";

const FILTERS: { id: "all" | ProjectDomain; label: string }[] = [
  { id: "all", label: "All Systems" },
  { id: "uav-hardware", label: "UAV & Custom PCB" },
  { id: "vision-ai", label: "Computer Vision" },
  { id: "robotics-ros2", label: "Robotics & PLC" },
];

export function WorkIndex() {
  const [filter, setFilter] = useState<"all" | ProjectDomain>("all");
  const [activeSlug, setActiveSlug] = useState<string>("autonomous-hexacopter");
  const [playInlineVideo, setPlayInlineVideo] = useState(false);

  const visible = useMemo(() => {
    const list = filter === "all" ? projects : projects.filter((p) => p.domain === filter);
    return list;
  }, [filter]);

  const activeProject: Project =
    visible.find((p) => p.slug === activeSlug) ?? visible[0] ?? projects[0];

  const selectProject = (slug: string) => {
    setActiveSlug(slug);
    setPlayInlineVideo(false);
  };

  return (
    <section id="work" className="hairline-t relative bg-[#f0efe9] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#646b67]">
              01 / Selected Engineering Systems
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-[-0.025em] text-[#202522] sm:text-4xl md:text-5xl">
              Built from schematic <span className="font-editorial italic font-normal text-[#315c9b]">to field test.</span>
            </h2>
          </div>

          {/* Clean underline filter tabs */}
          <div className="flex flex-wrap gap-5 border-b border-[#d8dad4] pb-2" role="tablist" aria-label="Filter projects">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(f.id);
                    const next = f.id === "all" ? projects[0] : projects.find((p) => p.domain === f.id);
                    if (next) selectProject(next.slug);
                  }}
                  className={`relative pb-2 text-xs tracking-wide transition ${
                    active ? "text-[#202522]" : "text-[#646b67] hover:text-[#202522]"
                  }`}
                >
                  {f.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[9px] h-[1.5px] bg-[#315c9b]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Split: Numbered Index (Left) + Sticky Preview Stage (Right) */}
        <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
          {/* Left: Numbered Editorial List */}
          <div className="hairline-t">
            {visible.map((p) => {
              const isSelected = p.slug === activeProject.slug;
              return (
                <div
                  key={p.slug}
                  onMouseEnter={() => selectProject(p.slug)}
                  className={`hairline-b transition-colors ${
                    isSelected ? "bg-[#e9e6de]" : "hover:bg-[#ece9e2]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => selectProject(p.slug)}
                    className="flex w-full items-baseline justify-between gap-4 px-2 py-5 text-left"
                    aria-expanded={isSelected}
                  >
                    <div className="flex min-w-0 items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-mono text-xs ${
                          isSelected ? "text-[#315c9b]" : "text-[#646b67]"
                        }`}
                      >
                        {p.index}
                      </span>
                      <div className="min-w-0">
                        <h3 className="truncate text-lg font-medium tracking-tight text-[#202522] sm:text-xl">
                          {p.title}
                        </h3>
                        <p className="mt-0.5 truncate text-xs text-[#646b67]">{p.subtitle}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-4">
                      <span className="hidden font-mono text-[11px] text-[#646b67] sm:inline">
                        {p.year}
                      </span>
                      <ArrowUpRight
                        size={16}
                        className={`transition-transform ${
                          isSelected ? "translate-x-0.5 -translate-y-0.5 text-[#315c9b]" : "text-[#646b67]"
                        }`}
                      />
                    </div>
                  </button>

                  {isSelected && (
                    <div className="px-2 pb-6 pl-10 sm:pl-14">
                      <p className="text-[13.5px] leading-relaxed text-[#58605c]">{p.description}</p>
                      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] tracking-wider text-[#646b67]">
                        {p.tech.slice(0, 5).map((t, idx) => (
                          <span key={t}>
                            {t}
                            {idx < Math.min(p.tech.length, 5) - 1 && (
                              <span className="ml-3 text-[#c3c6bd]">·</span>
                            )}
                          </span>
                        ))}
                      </div>
                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        <Link
                          href={`/projects/${p.slug}`}
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#202522] underline decoration-[#315c9b] underline-offset-4 transition hover:text-[#315c9b]"
                        >
                          Read Case Study <ArrowUpRight size={13} />
                        </Link>
                        {p.repo && (
                          <a
                            href={p.repo}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-[11px] uppercase tracking-wider text-[#646b67] transition hover:text-[#202522]"
                          >
                            GitHub Repo ↗
                          </a>
                        )}
                        {p.liveUrl && (
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-[11px] uppercase tracking-wider text-[#646b67] transition hover:text-[#202522]"
                          >
                            Live Simulator ↗
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Cinema / 3D Preview Frame */}
          <div className="lg:sticky lg:top-24">
            <div className="hairline overflow-hidden bg-[#fafaf7]">
              <div className="hairline-b flex items-center justify-between px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] text-[#646b67]">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#315c9b]" />
                  {activeProject.index} · {activeProject.domainLabel.toUpperCase()}
                </span>
                <span>{activeProject.status.toUpperCase()}</span>
              </div>

              {activeProject.media?.video ? (
                <div className="relative aspect-[16/10] w-full bg-black">
                  {playInlineVideo ? (
                    <video
                      key={activeProject.media.video.src}
                      src={activeProject.media.video.src}
                      poster={activeProject.media.video.poster}
                      controls
                      autoPlay
                      playsInline
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayInlineVideo(true)}
                      className="group relative h-full w-full text-left"
                      aria-label={`Play ${activeProject.title} video`}
                    >
                      <Image
                        src={activeProject.media.video.poster}
                        alt={activeProject.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover brightness-90 transition duration-700 group-hover:scale-[1.03] group-hover:brightness-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#f0efe9]/85 via-transparent to-transparent" />
                      <span className="absolute inset-0 grid place-items-center">
                        <span className="grid h-12 w-12 place-items-center rounded-full bg-[#202522] text-[#f0efe9] shadow-2xl transition group-hover:scale-110 group-hover:bg-[#315c9b]">
                          <Play size={18} className="translate-x-[1px]" />
                        </span>
                      </span>
                      <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-widest text-[#202522]">
                        {activeProject.media.video.cardLabel ?? "VIDEO"} · {activeProject.media.video.duration}
                      </span>
                    </button>
                  )}
                </div>
              ) : activeProject.media?.photos[0] ? (
                <div className="relative aspect-[16/10] w-full bg-[radial-gradient(circle_at_50%_45%,rgba(32,37,34,0.06),#0c0c0f_72%)]">
                  <Image
                    src={activeProject.media.photos[0].src}
                    alt={activeProject.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className={
                      activeProject.media.photos[0].surface === "studio"
                        ? "object-contain p-6"
                        : "object-cover"
                    }
                  />
                </div>
              ) : (
                <div className="bg-[#f5f3ee] p-4">
                  <SystemDiagram kind={activeProject.diagram} accent="#315c9b" />
                </div>
              )}

              <div className="p-5">
                <p className="text-sm font-medium text-[#202522]">{activeProject.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#646b67]">{activeProject.systemNotes}</p>
                <div className="mt-4 flex items-center justify-between border-t border-[#d8dad4] pt-3">
                  <span className="font-mono text-[10px] tracking-wider text-[#646b67]">
                    {activeProject.systemBlocks.slice(0, 3).join(" → ")}
                  </span>
                  <Link
                    href={`/projects/${activeProject.slug}`}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#315c9b] hover:underline"
                  >
                    Inspect <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
