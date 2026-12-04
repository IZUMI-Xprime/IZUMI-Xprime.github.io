import type { Metadata } from "next";
import type { ElementType, ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FlaskConical,
  Target,
  Boxes,
  Cpu,
  AppWindow,
  ListChecks,
  AlertTriangle,
  TestTube2,
  Flag,
  Rocket,
} from "lucide-react";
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
    openGraph: { title: `${p.title} · Darnish Sivaraj`, description: p.description },
  };
}

function Section({
  icon: Icon,
  kicker,
  title,
  children,
}: {
  icon: ElementType;
  kicker: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-label={title} className="rounded-2xl border border-[#1e2633] bg-[#11151d] p-6 md:p-7">
      <div className="flex items-center gap-2.5">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#38e1ff]/10 text-[#38e1ff]" aria-hidden="true">
          <Icon size={16} />
        </span>
        <div>
          <p className="font-mono text-[10px] tracking-[0.25em] text-[#5b6474]">{kicker}</p>
          <h2 className="text-[16px] font-semibold tracking-tight text-[#f5f7fa]">{title}</h2>
        </div>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Bullets({ items, dot = "#38e1ff" }: { items: string[]; dot?: string }) {
  return (
    <ul className="space-y-2.5">
      {items.map((s) => (
        <li key={s} className="flex gap-2.5 text-[14px] leading-relaxed text-[#c3cad4]">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: dot }} aria-hidden="true" />
          {s}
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
    <div className="relative">
      <div className="bg-blueprint absolute inset-0 h-[480px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-5 pb-24 pt-24 md:px-8 md:pt-28">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider text-[#5b6474]">
            <li>
              <Link href="/" className="transition hover:text-[#38e1ff]">
                HOME
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/#projects" className="transition hover:text-[#38e1ff]">
                PROJECTS
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[#c3cad4]">
              {p.title.toUpperCase()}
            </li>
          </ol>
        </nav>

        <p className="mt-8 font-mono text-[11px] tracking-[0.25em] text-[#5b6474]">
          PROJECT.{p.index} / {p.year}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#f5f7fa] md:text-5xl">{p.title}</h1>
        <p className="mt-2 text-[15px] text-[#38e1ff]">{p.subtitle}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className={cx("rounded-full border px-3 py-1 text-[12px]", statusStyle[p.status])}>
            {p.statusLabel}
          </span>
          {p.liveUrl && (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-1 text-[12px] text-emerald-300 transition hover:bg-emerald-400/20"
            >
              Live Demo <ArrowUpRight size={13} />
            </a>
          )}
          {p.repos && p.repos.length > 0 ? (
            p.repos.map((rl) => (
              <a
                key={rl.url}
                href={rl.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2a3547] px-3 py-1 text-[12px] text-[#f5f7fa] transition hover:border-[#38e1ff]/40"
              >
                <GithubIcon size={13} /> {rl.label} <ArrowUpRight size={13} />
              </a>
            ))
          ) : p.repo ? (
            <a
              href={p.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#2a3547] px-3 py-1 text-[12px] text-[#f5f7fa] transition hover:border-[#38e1ff]/40"
            >
              <GithubIcon size={13} /> Repository <ArrowUpRight size={13} />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#2a3547] px-3 py-1 font-mono text-[11px] text-[#5b6474]">
              <FlaskConical size={12} /> repo private / on request
            </span>
          )}
        </div>

        {/* Interactive 3D Blueprint + 2D Block Schematic */}
        <div className="mt-8">
          <ProjectArchitectureView
            kind={p.diagram}
            accent={p.accent}
            title={p.title}
            caption={p.diagramCaption}
          />
        </div>

        {/* Real Flight Video & Hardware Photo Gallery (when supplied) */}
        {p.media && (
          <section aria-label="Flight footage and hardware gallery" className="mt-8">
            <ProjectMediaShowcase media={p.media} accent={p.accent} projectTitle={p.title} />
          </section>
        )}

        <div className="mt-6 grid gap-4">
          <Section icon={Boxes} kicker="01 · OVERVIEW" title="System overview">
            <p className="text-[15px] leading-relaxed text-[#c3cad4]">{p.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.systemBlocks.map((b, i) => (
                <span key={b} className="inline-flex items-center gap-2">
                  <span className="rounded-lg border border-[#1e2633] bg-[#090b10] px-3 py-1.5 font-mono text-[12px] text-[#c3cad4]">
                    {b}
                  </span>
                  {i < p.systemBlocks.length - 1 && (
                    <span className="font-mono text-[#2a3547]" aria-hidden="true">
                      →
                    </span>
                  )}
                </span>
              ))}
            </div>
            <p className="mt-4 text-[14px] leading-relaxed text-[#929baa]">{p.systemNotes}</p>
          </Section>

          <Section icon={AlertTriangle} kicker="02 · PROBLEM" title="Problem statement">
            <p className="text-[15px] leading-relaxed text-[#c3cad4]">{p.problem}</p>
          </Section>

          <Section icon={Target} kicker="03 · OBJECTIVES" title="Engineering objectives">
            <Bullets items={p.objectives} />
          </Section>

          <div className="grid gap-4 md:grid-cols-2">
            <Section icon={Cpu} kicker="04A · HARDWARE" title="Hardware architecture">
              {p.hardware ? (
                <Bullets items={p.hardware} dot={p.accent} />
              ) : (
                <p className="rounded-xl border border-dashed border-[#2a3547] p-4 font-mono text-[12px] leading-relaxed text-[#5b6474]">
                  Not applicable — software-only system. No hardware claimed.
                </p>
              )}
            </Section>
            <Section icon={AppWindow} kicker="04B · SOFTWARE" title="Software architecture">
              <Bullets items={p.software} />
            </Section>
          </div>

          <Section icon={ListChecks} kicker="05 · METHOD" title="Implementation methodology">
            <Bullets items={p.methodology} dot="#34d399" />
            <div className="mt-4 rounded-xl border border-[#1e2633] bg-[#090b10] p-4">
              <p className="font-mono text-[10px] tracking-widest text-[#38e1ff]">DELIVERED COMPONENTS</p>
              <ul className="mt-2 space-y-1.5">
                {p.implementation.map((s) => (
                  <li key={s} className="flex gap-2 text-[13px] leading-relaxed text-[#c3cad4]">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#38e1ff]" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          <Section icon={AlertTriangle} kicker="06 · CHALLENGES" title="Technical challenges & solutions">
            <div className="space-y-3">
              {p.challenges.map((c) => (
                <div key={c.challenge} className="rounded-xl border border-[#1e2633] bg-[#090b10] p-4">
                  <p className="text-[13.5px] font-medium leading-relaxed text-[#f5f7fa]">
                    <span className="font-mono text-[10px] tracking-widest text-amber-300">CHALLENGE — </span>
                    {c.challenge}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#c3cad4]">
                    <span className="font-mono text-[10px] tracking-widest text-emerald-300">SOLUTION — </span>
                    {c.solution}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          <Section icon={TestTube2} kicker="07 · VERIFICATION" title="Testing & validation">
            <Bullets items={p.testing} dot="#a78bfa" />
          </Section>

          <Section icon={Flag} kicker="08 · OUTCOME" title="Results & limitations">
            <p className="text-[14px] leading-relaxed text-[#c3cad4]">{p.results}</p>
            <p className="mt-4 font-mono text-[10px] tracking-widest text-amber-300">KNOWN LIMITATIONS</p>
            <div className="mt-2">
              <Bullets items={p.limitations} dot="#fbbf24" />
            </div>
          </Section>

          <Section icon={Rocket} kicker="09 · NEXT" title="Future development">
            <Bullets items={p.future} dot="#f472b6" />
          </Section>

          <Section icon={Boxes} kicker="10 · STACK" title="Technologies & tools">
            <div className="flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="rounded-lg border border-[#1e2633] bg-[#090b10] px-3 py-1.5 font-mono text-[12px] text-[#c3cad4]">
                  {t}
                </span>
              ))}
            </div>
            <p className="mt-4 font-mono text-[10px] tracking-widest text-[#38e1ff]">MY CONTRIBUTIONS</p>
            <div className="mt-2">
              <Bullets items={p.contributions} dot="#34d399" />
            </div>
          </Section>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Link
            href={`/projects/${prev.slug}`}
            className="card-hover group rounded-2xl border border-[#1e2633] bg-[#11151d] p-5"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.25em] text-[#5b6474]">
              <ArrowLeft size={12} /> PREV SYSTEM
            </span>
            <span className="mt-2 block text-[16px] font-semibold text-[#f5f7fa] group-hover:text-[#38e1ff]">
              {prev.title}
            </span>
            <span className="mt-0.5 block text-[13px] text-[#929baa]">{prev.subtitle}</span>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="card-hover group rounded-2xl border border-[#1e2633] bg-[#11151d] p-5 text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.25em] text-[#5b6474]">
              NEXT SYSTEM <ArrowRight size={12} />
            </span>
            <span className="mt-2 block text-[16px] font-semibold text-[#f5f7fa] group-hover:text-[#38e1ff]">
              {next.title}
            </span>
            <span className="mt-0.5 block text-[13px] text-[#929baa]">{next.subtitle}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
