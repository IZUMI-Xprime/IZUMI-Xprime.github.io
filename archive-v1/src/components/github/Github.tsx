"use client";

import { useEffect, useState } from "react";
import { Star, GitFork, ExternalLink, CircleAlert } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { GITHUB_USERNAME, GITHUB_URL } from "@/data/profile";
import { projects } from "@/data/projects";
import { SectionHeading, Reveal } from "@/components/ui/Reveal";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
}

export function GithubSection() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(!!GITHUB_USERNAME);

  useEffect(() => {
    if (!GITHUB_USERNAME) return;
    (async () => {
      try {
        const r = await fetch(`/api/github?username=${encodeURIComponent(GITHUB_USERNAME)}`);
        if (!r.ok) throw new Error("github api failed");
        const j = await r.json();
        setRepos(j.repos ?? []);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const live = !!GITHUB_USERNAME && !error && repos && repos.length > 0;

  // Evidence-based mapping (verified via GitHub API file inspection):
  // the three vision repos are the Wildlife Sentinel lineage —
  // main repo, tracker iteration, and early prototype respectively.
  // All other portfolio projects have no public repo and are not linked.
  const REPO_CASE_STUDY: Record<string, { href: string; note: string }> = {
    AeroBOS: { href: "/projects/aerobos", note: "AeroBOS — OpenCV AI 2026 case study" },
    "image-recognition": { href: "/projects/wildlife-sentinel", note: "Wildlife Sentinel — main repo" },
    "image--recognition": { href: "/projects/wildlife-sentinel", note: "Wildlife Sentinel — tracker iteration" },
    "animal-recognition": { href: "/projects/wildlife-sentinel", note: "Wildlife Sentinel — early prototype" },
  };

  return (
    <section id="github" aria-label="GitHub activity" className="scroll-mt-20 border-t border-[#1e2633]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          index="07"
          eyebrow="GitHub / Development Activity"
          title="Code that backs the claims."
          body={
            GITHUB_USERNAME
              ? `Live public repositories for @${GITHUB_USERNAME}.`
              : "Live sync activates when a GitHub username is set in src/data/profile.ts. Until then — the project mirrors below, with zero fabricated stats."
          }
        />

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-44 animate-pulse rounded-2xl border border-[#1e2633] bg-[#11151d]" />
            ))}
          </div>
        ) : live ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repos!.slice(0, 6).map((r, i) => (
              <Reveal key={r.id} delay={(i % 3) * 0.06}>
                <article className="card-hover h-full rounded-2xl border border-[#1e2633] bg-[#11151d] p-5">
                  <div className="flex items-center justify-between">
                    <GithubIcon size={17} className="text-[#38e1ff]" />
                    <a
                      href={r.html_url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${r.name} on GitHub`}
                      className="text-[#5b6474] transition hover:text-[#38e1ff]"
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>
                  <h3 className="mt-3 truncate font-mono text-[14px] text-[#f5f7fa]">
                    <a href={r.html_url} target="_blank" rel="noreferrer" className="transition hover:text-[#38e1ff]">
                      {r.name}
                    </a>
                  </h3>
                  <p className="mt-2 line-clamp-2 min-h-[40px] text-[13px] leading-relaxed text-[#929baa]">
                    {r.description ?? "No description provided."}
                  </p>
                  {REPO_CASE_STUDY[r.name] && (
                    <a
                      href={REPO_CASE_STUDY[r.name].href}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#38e1ff]/10 px-3 py-1.5 text-[12px] font-medium text-[#38e1ff] transition hover:bg-[#38e1ff]/20"
                    >
                      → {REPO_CASE_STUDY[r.name].note}
                    </a>
                  )}
                  <div className="mt-4 flex items-center gap-4 font-mono text-[11px] text-[#5b6474]">
                    {r.language && <span className="text-[#929baa]">● {r.language}</span>}
                    <span className="inline-flex items-center gap-1"><Star size={12} /> {r.stargazers_count}</span>
                    <span className="inline-flex items-center gap-1"><GitFork size={12} /> {r.forks_count}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <div>
            {!GITHUB_USERNAME && (
              <Reveal>
                <p className="mb-6 flex max-w-2xl items-start gap-2 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] p-4 text-[13px] leading-relaxed text-amber-200">
                  <CircleAlert size={16} className="mt-0.5 shrink-0" />
                  No GitHub username configured — showing project mirrors without stars/forks rather than fake
                  statistics. Set <span className="font-mono">GITHUB_USERNAME</span> in{" "}
                  <span className="font-mono">src/data/profile.ts</span> to enable live fetching.
                </p>
              </Reveal>
            )}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 3) * 0.06}>
                  <div className="card-hover h-full rounded-2xl border border-[#1e2633] bg-[#11151d] p-5">
                    <div className="flex items-center justify-between">
                      <GithubIcon size={17} className="text-[#5b6474]" />
                      <span className="font-mono text-[10px] tracking-widest text-[#5b6474]">{p.index}</span>
                    </div>
                    <h3 className="mt-3 font-mono text-[14px] text-[#f5f7fa]">{p.slug}</h3>
                    <p className="mt-2 line-clamp-2 min-h-[40px] text-[13px] leading-relaxed text-[#929baa]">
                      {p.subtitle}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tech.slice(0, 3).map((t) => (
                        <span key={t} className="rounded border border-[#1e2633] px-1.5 py-0.5 font-mono text-[10px] text-[#929baa]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}

        <Reveal delay={0.1}>
          <div className="mt-8 text-center">
            {GITHUB_USERNAME ? (
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#2a3547] bg-[#11151d] px-6 py-3 text-sm text-[#f5f7fa] transition hover:border-[#38e1ff]/40"
              >
                <GithubIcon size={16} /> View GitHub profile
              </a>
            ) : (
              <p className="mx-auto max-w-md font-mono text-[12px] leading-relaxed text-[#5b6474]">
                No public profile linked yet — add{" "}
                <span className="text-[#929baa]">GITHUB_USERNAME</span> in{" "}
                <span className="text-[#929baa]">src/data/profile.ts</span> to activate
                this button. Repositories available on request.
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
