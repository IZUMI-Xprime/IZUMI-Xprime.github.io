"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Box,
  ChevronDown,
  CircuitBoard,
  Film,
  FlaskConical,
  Globe,
  Play,
  Target,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { projects, statusStyle, type Project, type ProjectDomain } from "@/data/projects";
import { SectionHeading, Reveal } from "@/components/ui/Reveal";
import { SystemDiorama3D } from "@/components/three/SystemDiorama3D";
import { ProjectMediaShowcase } from "@/components/projects/ProjectMediaShowcase";
import { cx } from "@/lib/utils";

const DOMAIN_FILTERS: { id: "all" | ProjectDomain; label: string }[] = [
  { id: "all", label: "All Systems" },
  { id: "vision-ai", label: "Vision & AI" },
  { id: "uav-hardware", label: "UAV & PCB" },
  { id: "robotics-ros2", label: "Robotics & Automation" },
];

function PipelineStrip({ p }: { p: Project }) {
  const shown = p.systemBlocks.slice(0, 4);
  const extra = p.systemBlocks.length - shown.length;
  return (
    <div
      className="flex flex-wrap items-center gap-1.5 rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] px-3 py-2.5"
      aria-label={`System pipeline: ${p.systemBlocks.join(", ")}`}
    >
      <span className="mr-1 font-mono text-[9px] tracking-[0.2em] text-[#58605c]">PIPELINE</span>
      {shown.map((b, i) => (
        <span key={b} className="inline-flex items-center gap-1.5">
          <span
            className="rounded-[2px] border px-2 py-1 font-mono text-[10px] text-[#58605c]"
            style={{ borderColor: `${p.accent}44`, background: `${p.accent}0f` }}
          >
            {b}
          </span>
          {(i < shown.length - 1 || extra > 0) && (
            <span className="font-mono text-[10px]" style={{ color: p.accent }} aria-hidden="true">
              →
            </span>
          )}
        </span>
      ))}
      {extra > 0 && <span className="font-mono text-[10px] text-[#58605c]">+{extra} more</span>}
    </div>
  );
}

function ProjectCard({
  p,
  i,
  onInspect3D,
  onInspectMedia,
}: {
  p: Project;
  i: number;
  onInspect3D: (project: Project) => void;
  onInspectMedia: (project: Project) => void;
}) {
  const [open, setOpen] = useState(i === 0);
  const panelId = `project-panel-${p.slug}`;
  const repoLinks = p.repos && p.repos.length > 0 ? p.repos : p.repo ? [{ label: "Repository", url: p.repo }] : [];

  return (
    <Reveal delay={(i % 2) * 0.05}>
      <article
        aria-labelledby={`project-title-${p.slug}`}
        className="card-hover flex h-full flex-col overflow-hidden rounded-[2px] border border-[#d8dad4] bg-[#f0efe9]/95"
      >
        <div
          className="h-1 w-full"
          style={{ background: `linear-gradient(90deg, ${p.accent}, transparent 85%)` }}
          aria-hidden="true"
        />
        <div className="flex items-start justify-between gap-4 p-6 pb-0">
          <div className="min-w-0">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#58605c]">
              {p.index} <span aria-hidden="true">·</span> {p.year} <span aria-hidden="true">·</span>{" "}
              {p.domainLabel.toUpperCase()}
            </p>
            <h3 id={`project-title-${p.slug}`} className="mt-2 text-[22px] font-semibold tracking-tight text-[#202522]">
              {p.title}
            </h3>
            <p className="mt-1 text-[13px] leading-snug text-[#315c9b]">{p.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => onInspect3D(p)}
            className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wider transition hover:scale-105"
            style={{
              borderColor: `${p.accent}66`,
              color: p.accent,
              background: `${p.accent}14`,
            }}
            aria-label={`Inspect ${p.title} in 3D`}
          >
            <Box size={11} aria-hidden="true" /> 3D MODEL
          </button>
        </div>

        <div className="px-6 pt-4">
          <span className={cx("inline-block rounded-full border px-3 py-1 text-[11px] font-medium", statusStyle[p.status])}>
            {p.statusLabel}
          </span>
          <p className="mt-4 text-[14px] leading-relaxed text-[#444b46]">{p.description}</p>
        </div>

        <div className="px-6 pt-4">
          <PipelineStrip p={p} />
        </div>

        {/* Aesthetic Flight Video & Hardware / PCB Preview Strip (when supplied) */}
        {p.media && (
          <div className="px-6 pt-4">
            {p.media.video ? (
              <div className="grid grid-cols-4 gap-2 rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] p-2">
                <button
                  type="button"
                  onClick={() => onInspectMedia(p)}
                  className="group relative col-span-2 aspect-[16/10] overflow-hidden rounded-[2px] border border-[#d8dad4]"
                  aria-label={`Watch ${p.title} flight test video`}
                >
                  <Image
                    src={p.media.video.poster}
                    alt={`${p.title} flight video preview`}
                    fill
                    sizes="(max-width: 768px) 50vw, 240px"
                    className="object-cover brightness-90 transition duration-500 group-hover:scale-105 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#f0efe9]/90 via-[#f0efe9]/20 to-transparent" />
                  <span
                    className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9px] tracking-widest backdrop-blur"
                    style={{
                      borderColor: `${p.accent}66`,
                      background: "rgba(5,8,16,0.8)",
                      color: p.accent,
                    }}
                  >
                    <Film size={9} /> {p.media.video.duration}
                  </span>
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-[#c3c6bd] bg-[#f5f3ee]/80 text-[#202522] shadow-[0_0_24px_rgba(49,92,155,0.45)] backdrop-blur transition group-hover:scale-110">
                      <Play size={14} className="translate-x-[1px]" />
                    </span>
                  </span>
                  <span className="absolute bottom-1.5 left-2 font-mono text-[9px] tracking-wider text-[#e5e2da]">
                    {p.media.video.cardLabel ?? "VIDEO DEMO"}
                  </span>
                </button>
                {p.media.photos.slice(0, 2).map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => onInspectMedia(p)}
                    className="group relative aspect-[4/5] overflow-hidden rounded-[2px] border border-[#d8dad4] sm:aspect-auto"
                    aria-label={`View ${photo.title}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      sizes="120px"
                      className="object-cover brightness-90 transition duration-500 group-hover:scale-105 group-hover:brightness-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#f0efe9]/85 via-transparent to-transparent" />
                    <span className="absolute bottom-1.5 left-1.5 right-1.5 truncate font-mono text-[8.5px] tracking-wider text-[#444b46]">
                      {idx === 1 && p.media!.photos.length > 2
                        ? `+${p.media!.photos.length - 1} PHOTOS`
                        : photo.tag}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2 rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] p-2">
                {p.media.photos.slice(0, 3).map((photo) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => onInspectMedia(p)}
                    className="group relative aspect-[4/3] overflow-hidden rounded-[2px] border border-[#d8dad4]"
                    style={{
                      background: `radial-gradient(circle at 50% 42%, ${p.accent}1f, #f5f3ee 75%)`,
                    }}
                    aria-label={`Inspect ${photo.title}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      sizes="160px"
                      className={
                        photo.surface === "studio"
                          ? "object-contain p-2 pb-5 drop-shadow-[0_10px_18px_rgba(0,0,0,0.85)] transition duration-500 group-hover:scale-105"
                          : "object-cover brightness-90 transition duration-500 group-hover:scale-105"
                      }
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#f0efe9]/90 via-transparent to-transparent" />
                    <span className="absolute bottom-1.5 left-1.5 right-1.5 truncate font-mono text-[8.5px] tracking-wider text-[#444b46]">
                      {photo.tag}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5 px-6 pt-4" aria-label="Technologies">
          {p.tech.slice(0, 6).map((t) => (
            <span
              key={t}
              className="rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] px-2 py-1 font-mono text-[11px] text-[#58605c]"
            >
              {t}
            </span>
          ))}
          {p.tech.length > 6 && (
            <span className="rounded-[2px] px-2 py-1 font-mono text-[11px] text-[#58605c]">
              +{p.tech.length - 6}
            </span>
          )}
        </div>

        {open && (
          <div id={panelId} className="space-y-3 px-6 pt-5">
            <div className="rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] p-4">
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-[#315c9b]">
                <Target size={12} aria-hidden="true" /> TOP OBJECTIVES
              </p>
              <ul className="mt-2 space-y-1.5">
                {p.objectives.slice(0, 3).map((s) => (
                  <li key={s} className="flex gap-2 text-[13px] leading-relaxed text-[#444b46]">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#315c9b]" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] p-4">
              <p className="font-mono text-[10px] tracking-widest text-[#315c9b]">KEY CHALLENGE → SOLUTION</p>
              <p className="mt-2 text-[13px] leading-relaxed text-[#444b46]">
                <span className="text-[#58605c]">Challenge: </span>
                {p.challenges[0]?.challenge}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#444b46]">
                <span className="text-emerald-300">Solution: </span>
                {p.challenges[0]?.solution}
              </p>
            </div>
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2 p-6">
          <button
            type="button"
            onClick={() => onInspect3D(p)}
            className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#315c9b]/35 bg-[#315c9b]/10 px-3.5 py-2 text-[13px] font-medium text-[#315c9b] transition hover:bg-[#315c9b]/20"
          >
            <Box size={14} aria-hidden="true" /> Inspect 3D
          </button>
          {p.media && (
            <button
              type="button"
              onClick={() => onInspectMedia(p)}
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-indigo-400/35 bg-indigo-400/10 px-3.5 py-2 text-[13px] font-medium text-indigo-300 transition hover:bg-indigo-400/20"
            >
              {p.media.video ? (
                <>
                  <Film size={14} aria-hidden="true" /> {p.media.buttonLabel ?? "Demo & Stills"}
                </>
              ) : (
                <>
                  <CircuitBoard size={14} aria-hidden="true" /> {p.media.buttonLabel ?? "Media Gallery"}
                </>
              )}
            </button>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#d8dad4] px-3.5 py-2 text-[13px] text-[#202522] transition hover:border-[#315c9b]/40"
          >
            {open ? "Collapse" : "Breakdown"}
            <ChevronDown size={15} className={cx("transition-transform", open && "rotate-180")} aria-hidden="true" />
          </button>
          <Link
            href={`/projects/${p.slug}`}
            className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#e9e6de] px-3.5 py-2 text-[13px] font-medium text-[#202522] transition hover:bg-[#e5e2da]"
            aria-label={`Open full case study for ${p.title}`}
          >
            Case study <ArrowUpRight size={15} aria-hidden="true" />
          </Link>

          {p.liveUrl && (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-[2px] border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-[12px] text-emerald-300 transition hover:bg-emerald-400/20"
            >
              <Globe size={13} /> Live Demo
            </a>
          )}

          {repoLinks.length > 0 ? (
            repoLinks.map((rl) => (
              <a
                key={rl.url}
                href={rl.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-2 text-[12px] text-[#58605c] transition hover:text-[#202522]"
              >
                <GithubIcon size={14} /> {rl.label}
              </a>
            ))
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-2 font-mono text-[11px] text-[#58605c]">
              <FlaskConical size={13} aria-hidden="true" /> repo private / on request
            </span>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  const [domain, setDomain] = useState<"all" | ProjectDomain>("all");
  const [modalState, setModalState] = useState<{ project: Project; tab: "3d" | "media" } | null>(null);

  const visible = useMemo(
    () => (domain === "all" ? projects : projects.filter((p) => p.domain === domain)),
    [domain]
  );

  useEffect(() => {
    if (!modalState) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalState(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [modalState]);

  const modalProject = modalState?.project ?? null;
  const modalTab = modalState?.tab ?? "3d";

  return (
    <section id="projects" className="scroll-mt-20 border-t border-[#d8dad4] bg-[#f0efe9]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          index="03"
          eyebrow="Featured Engineering Systems"
          title="Systems designed, simulated, and built."
          body="Five systems across UAV surveillance, computer vision, custom 20A 6S PCBs, coupled serial robotics (Aakruti 2026), and PLC pneumatic automation (JASC JANATICS) — each inspectable in 3D."
        />

        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by domain">
          {DOMAIN_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={domain === f.id}
              onClick={() => setDomain(f.id)}
              className={`rounded-[2px] border px-3 py-1.5 font-mono text-[11px] tracking-wider transition ${
                domain === f.id
                  ? "border-[#315c9b]/50 bg-[#315c9b]/15 text-[#315c9b]"
                  : "border-[#d8dad4] bg-[#f0efe9] text-[#58605c] hover:text-[#202522]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid items-stretch gap-5 lg:grid-cols-2">
          {visible.map((p, i) => (
            <ProjectCard
              key={p.slug}
              p={p}
              i={i}
              onInspect3D={(proj) => setModalState({ project: proj, tab: "3d" })}
              onInspectMedia={(proj) => setModalState({ project: proj, tab: "media" })}
            />
          ))}
        </div>
      </div>

      {/* 3D Blueprint & Flight Media Inspector Modal */}
      {modalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-3d-title"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setModalState(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2px] border border-[#d8dad4] bg-[#f0efe9] shadow-[0_30px_100px_rgba(0,0,0,0.9)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#d8dad4] bg-[#f0efe9]/95 px-5 py-4 backdrop-blur">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em]" style={{ color: modalProject.accent }}>
                  {modalTab === "media"
                    ? (modalProject.media?.galleryLabel ?? "MEDIA & DEMO SHOWCASE")
                    : "3D ARCHITECTURE INSPECTOR"}{" "}
                  · {modalProject.index}
                </p>
                <h3 id="modal-3d-title" className="mt-1 text-lg font-semibold text-[#202522]">
                  {modalProject.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {modalProject.media && (
                  <div className="inline-flex rounded-[2px] border border-[#d8dad4] bg-[#f0efe9] p-1">
                    <button
                      type="button"
                      onClick={() => setModalState({ project: modalProject, tab: "3d" })}
                      className={`inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1 font-mono text-[11px] transition ${
                        modalTab === "3d" ? "bg-[#315c9b]/15 text-[#315c9b]" : "text-[#58605c] hover:text-[#202522]"
                      }`}
                    >
                      <Box size={12} /> 3D Model
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalState({ project: modalProject, tab: "media" })}
                      className={`inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1 font-mono text-[11px] transition ${
                        modalTab === "media" ? "bg-[#315c9b]/15 text-[#315c9b]" : "text-[#58605c] hover:text-[#202522]"
                      }`}
                    >
                      {modalProject.media.video ? (
                        <>
                          <Film size={12} /> {modalProject.media.buttonLabel ?? "Demo & Stills"}
                        </>
                      ) : (
                        <>
                          <CircuitBoard size={12} /> {modalProject.media.buttonLabel ?? "Media Gallery"}
                        </>
                      )}
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setModalState(null)}
                  aria-label="Close inspector"
                  className="grid h-9 w-9 place-items-center rounded-[2px] border border-[#d8dad4] bg-[#f0efe9] text-[#58605c] transition hover:text-[#202522]"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-5">
              {modalTab === "media" && modalProject.media ? (
                <ProjectMediaShowcase
                  media={modalProject.media}
                  accent={modalProject.accent}
                  projectTitle={modalProject.title}
                />
              ) : (
                <>
                  <SystemDiorama3D
                    kind={modalProject.diagram}
                    accent={modalProject.accent}
                    title={modalProject.title}
                    compact
                  />
                  <p className="mt-3 text-[13px] leading-relaxed text-[#58605c]">{modalProject.systemNotes}</p>
                </>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#d8dad4] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {modalProject.systemBlocks.map((b) => (
                    <span
                      key={b}
                      className="rounded border border-[#d8dad4] bg-[#f5f3ee] px-2 py-1 font-mono text-[10px] text-[#444b46]"
                    >
                      {b}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects/${modalProject.slug}`}
                  onClick={() => setModalState(null)}
                  className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#315c9b] px-4 py-2 text-xs font-semibold text-[#fafaf7] transition hover:bg-[#315c9b]"
                >
                  Open Full Case Study <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
