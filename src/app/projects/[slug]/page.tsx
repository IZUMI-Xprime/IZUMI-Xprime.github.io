import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { projects, statusStyle } from "@/data/projects";
import { ProjectArchitectureView } from "@/components/projects/ProjectArchitectureView";
import { ProjectMediaShowcase } from "@/components/projects/ProjectMediaShowcase";
import { cx } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return { title: "Project not found" };
  return {
    title: p.title,
    description: p.description,
    openGraph: { title: `${p.title} · S Darnish`, description: p.description },
  };
}

function LedgerSection({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-label={title}
      className="hairline-t grid gap-6 py-10 md:grid-cols-12 md:gap-10"
    >
      <div className="md:col-span-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#315c9b]">
          {index}
        </span>
        <h2 className="mt-2 text-lg font-medium tracking-tight text-[#202522]">{title}</h2>
      </div>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((s) => (
        <li key={s} className="flex gap-3 text-[15px] leading-relaxed text-[#444b46]">
          <span
            className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#315c9b]"
            aria-hidden="true"
          />
          <span>{s}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const idx = projects.findIndex((x) => x.slug === slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <div className="relative bg-[#f0efe9] text-[#202522]">
      <div
        className="bg-architectural-grid pointer-events-none absolute inset-x-0 top-0 h-[440px] opacity-45"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 pb-28 pt-28 sm:px-10 lg:px-16">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#646b67]">
            <li>
              <Link href="/" className="transition hover:text-[#202522]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/#work" className="transition hover:text-[#202522]">
                Work
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[#444b46]">
              {p.title}
            </li>
          </ol>
        </nav>

        {/* Monograph Header */}
        <header className="mt-10 pb-12">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[#646b67]">
            <span className="text-[#315c9b]">System {p.index}</span>
            <span>/</span>
            <span>{p.year}</span>
            <span>/</span>
            <span className={cx("rounded-sm border px-2 py-0.5 text-[10px]", statusStyle[p.status])}>
              {p.statusLabel}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-serif text-4xl font-normal tracking-[-0.03em] text-[#202522] sm:text-5xl md:text-6xl">
            {p.title}
          </h1>
          <p className="mt-4 max-w-2xl font-serif text-2xl italic text-[#444b46] sm:text-3xl">
            {p.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {p.liveUrl && (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#202522] px-5 py-2.5 text-sm font-medium text-[#f0efe9] transition hover:bg-[#315c9b]"
              >
                Live Demo <ArrowUpRight size={15} />
              </a>
            )}
            {p.repos && p.repos.length > 0 ? (
              p.repos.map((rl) => (
                <a
                  key={rl.url}
                  href={rl.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#d8dad4] bg-[#fafaf7] px-5 py-2.5 text-sm text-[#202522] transition hover:border-[#315c9b]/60"
                >
                  <GithubIcon size={14} /> {rl.label} <ArrowUpRight size={14} />
                </a>
              ))
            ) : p.repo ? (
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#d8dad4] bg-[#fafaf7] px-5 py-2.5 text-sm text-[#202522] transition hover:border-[#315c9b]/60"
              >
                <GithubIcon size={14} /> Repository <ArrowUpRight size={14} />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 border border-dashed border-[#d8dad4] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-[#646b67]">
                <Lock size={12} /> Repo private / available on request
              </span>
            )}
          </div>
        </header>

        {/* 2D Block Diagram */}
        <div className="hairline-t py-10">
          <ProjectArchitectureView
            kind={p.diagram}
            accent={p.accent}
            caption={p.diagramCaption}
          />
        </div>

        {/* Real Media & Hardware / Flight Gallery */}
        {p.media && (
          <section aria-label="Flight footage and hardware gallery" className="hairline-t py-10">
            <ProjectMediaShowcase media={p.media} accent={p.accent} projectTitle={p.title} />
          </section>
        )}

        {/* Editorial Specification Ledger */}
        <div>
          <LedgerSection index="01 — Overview" title="System Architecture">
            <p className="text-[16px] leading-relaxed text-[#202522]">{p.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {p.systemBlocks.map((b, i) => (
                <span key={b} className="inline-flex items-center gap-2">
                  <span className="border border-[#d8dad4] bg-[#fafaf7] px-3 py-1.5 font-mono text-[12px] text-[#444b46]">
                    {b}
                  </span>
                  {i < p.systemBlocks.length - 1 && (
                    <span className="font-mono text-[#646b67]" aria-hidden="true">
                      →
                    </span>
                  )}
                </span>
              ))}
            </div>
            <p className="mt-5 text-[14px] leading-relaxed text-[#58605c]">{p.systemNotes}</p>
          </LedgerSection>

          <LedgerSection index="02 — Problem" title="Engineering Constraints">
            <p className="text-[15px] leading-relaxed text-[#444b46]">{p.problem}</p>
            <div className="mt-6">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#646b67]">
                Design Objectives
              </p>
              <Bullets items={p.objectives} />
            </div>
          </LedgerSection>

          <LedgerSection index="03 — Subsystems" title="Hardware & Software">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#646b67]">
                  Hardware Stack
                </p>
                {p.hardware ? (
                  <Bullets items={p.hardware} />
                ) : (
                  <p className="border border-dashed border-[#d8dad4] p-4 font-mono text-[12px] leading-relaxed text-[#646b67]">
                    Software-only architecture. No physical hardware claimed.
                  </p>
                )}
              </div>
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#646b67]">
                  Software Pipeline
                </p>
                <Bullets items={p.software} />
              </div>
            </div>
          </LedgerSection>

          <LedgerSection index="04 — Execution" title="Methodology & Deliverables">
            <Bullets items={p.methodology} />
            <div className="mt-6 border border-[#d8dad4] bg-[#fafaf7] p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#315c9b]">
                Delivered Artifacts
              </p>
              <ul className="mt-3 space-y-2">
                {p.implementation.map((s) => (
                  <li key={s} className="flex gap-2.5 text-[14px] leading-relaxed text-[#444b46]">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#202522]" aria-hidden="true" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </LedgerSection>

          <LedgerSection index="05 — Tradeoffs" title="Challenges & Validation">
            <div className="space-y-4">
              {p.challenges.map((c) => (
                <div key={c.challenge} className="border border-[#d8dad4] bg-[#fafaf7] p-5">
                  <p className="text-[14px] font-medium leading-relaxed text-[#202522]">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#315c9b]">
                      Challenge —{" "}
                    </span>
                    {c.challenge}
                  </p>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#58605c]">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#444b46]">
                      Resolution —{" "}
                    </span>
                    {c.solution}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#646b67]">
                Bench & Field Verification
              </p>
              <Bullets items={p.testing} />
            </div>
          </LedgerSection>

          <LedgerSection index="06 — Outcome" title="Results, Scope & Next Steps">
            <p className="text-[15px] leading-relaxed text-[#202522]">{p.results}</p>
            <div className="mt-6 grid gap-8 md:grid-cols-2">
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#646b67]">
                  Known Limitations
                </p>
                <Bullets items={p.limitations} />
              </div>
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#646b67]">
                  Future Roadmap
                </p>
                <Bullets items={p.future} />
              </div>
            </div>
          </LedgerSection>

          <LedgerSection index="07 — Ledger" title="Technologies & Role">            <div className="flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="border border-[#d8dad4] bg-[#fafaf7] px-3 py-1.5 font-mono text-[12px] text-[#444b46]"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#646b67]">
                Individual Contributions
              </p>
              <Bullets items={p.contributions} />
            </div>
          </LedgerSection>

          {p.journal && p.journal.length > 0 && (
            <LedgerSection index="08 — Journal" title="Build Journal">
              <ol>
                {p.journal.map((entry, i) => (
                  <li
                    key={entry.stage}
                    className={i === 0 ? "pb-6" : "hairline-t py-6 last:pb-0"}
                  >
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#315c9b]">
                      <span>{entry.stage}</span>
                      {entry.evidence && (
                        <span className="text-[#646b67]">· {entry.evidence}</span>
                      )}
                    </div>
                    <h3 className="mt-2 font-serif text-xl text-[#202522]">{entry.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#444b46]">{entry.body}</p>
                  </li>
                ))}
              </ol>
            </LedgerSection>
          )}
        </div>

        {/* Previous / Next System Split */}
        <nav
          aria-label="Adjacent systems"
          className="hairline-t mt-4 grid gap-4 pt-10 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prev.slug}`}
            className="group border border-[#d8dad4] bg-[#fafaf7] p-6 transition hover:border-[#315c9b]/50"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#646b67]">
              <ArrowLeft size={12} /> Previous System
            </span>
            <span className="mt-3 block text-lg font-medium text-[#202522] transition group-hover:text-[#315c9b]">
              {prev.title}
            </span>
            <span className="mt-1 block text-sm text-[#58605c]">{prev.subtitle}</span>
          </Link>

          <Link
            href={`/projects/${next.slug}`}
            className="group border border-[#d8dad4] bg-[#fafaf7] p-6 text-right transition hover:border-[#315c9b]/50"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#646b67]">
              Next System <ArrowRight size={12} />
            </span>
            <span className="mt-3 block text-lg font-medium text-[#202522] transition group-hover:text-[#315c9b]">
              {next.title}
            </span>
            <span className="mt-1 block text-sm text-[#58605c]">{next.subtitle}</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
