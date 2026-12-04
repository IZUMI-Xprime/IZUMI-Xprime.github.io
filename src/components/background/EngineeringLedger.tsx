"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { experience, education, achievements } from "@/data/background";
import { GITHUB_USERNAME, GITHUB_URL } from "@/data/profile";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
}

export function EngineeringLedger() {
  const [repos, setRepos] = useState<Repo[]>([]);

  useEffect(() => {
    let active = true;
    fetch(`/api/github?username=${encodeURIComponent(GITHUB_USERNAME)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (active && d?.repos) setRepos(d.repos);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="ledger" className="hairline-t bg-[#f0efe9] py-24 md:py-32">
      <div className="mx-auto max-w-6xl space-y-24 px-5 md:px-10">
        {/* 1. Technical Skills — 4 Clean Swiss Typographic Columns */}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#646b67]">
            03 / Capabilities Matrix
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal tracking-[-0.025em] text-[#202522] sm:text-4xl">
            Technical Stack
          </h2>

          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {skillCategories.map((cat) => (
              <div key={cat.id} className="hairline-t pt-5">
                <h3 className="text-sm font-medium text-[#202522]">{cat.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#646b67]">{cat.summary}</p>
                <ul className="mt-4 space-y-1.5 font-mono text-xs text-[#444b46]">
                  {cat.skills.map((s) => (
                    <li key={s} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#315c9b]" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Internships & Industrial Exposure — Editorial Rows */}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#646b67]">
            04 / Industrial &amp; Student Experience
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal tracking-[-0.025em] text-[#202522] sm:text-4xl">
            Internships &amp; Leadership
          </h2>

          <div className="hairline-t mt-10">
            {experience.map((e) => (
              <article
                key={`${e.org}-${e.period}`}
                className="hairline-b grid gap-4 py-7 md:grid-cols-[220px_1fr]"
              >
                <div className="font-mono text-xs">
                  <p className="text-[#315c9b]">{e.period}</p>
                  <p className="mt-1.5 text-[#646b67]">{e.org}</p>
                  {e.location && <p className="mt-0.5 text-[11px] text-[#7a827d]">{e.location}</p>}
                </div>
                <div>
                  <h3 className="text-lg font-medium text-[#202522]">{e.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#58605c]">{e.body}</p>
                  {e.bullets && (
                    <ul className="mt-3 space-y-1.5 text-[13px] leading-relaxed text-[#646b67]">
                      {e.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#c3c6bd]" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 3. Education & Achievements Ledger */}
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#646b67]">
              05 / Education
            </p>
            <div className="hairline-t mt-6">
              {education.map((ed) => (
                <article key={ed.title} className="hairline-b py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-medium text-[#202522]">{ed.title}</h3>
                    <span className="font-mono text-xs text-[#315c9b]">{ed.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-[#646b67]">{ed.org}</p>
                  <p className="mt-3 text-[13px] leading-relaxed text-[#58605c]">{ed.body}</p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#646b67]">
              06 / Achievements &amp; Highlights
            </p>
            <div className="hairline-t mt-6">
              {achievements.map((a) => (
                <article key={a.title} className="hairline-b py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-medium text-[#202522]">{a.title}</h3>
                    <span className="font-mono text-[10px] tracking-widest text-[#315c9b]">{a.badge}</span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-[#646b67]">
                    {a.issuer} · {a.period}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#58605c]">{a.note}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Compact Live GitHub Repository Strip */}
        {repos.length > 0 && (
          <div>
            <div className="flex items-baseline justify-between border-b border-[#d8dad4] pb-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#646b67]">
                07 / Public Code (@{GITHUB_USERNAME})
              </p>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#202522] hover:text-[#315c9b]"
              >
                All Repositories <ArrowUpRight size={13} />
              </a>
            </div>
            <div className="divide-y divide-[#e2e0d8]">
              {repos.slice(0, 6).map((r) => (
                <a
                  key={r.id}
                  href={r.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-wrap items-baseline justify-between gap-4 py-3.5 transition hover:bg-[#ece9e2]"
                >
                  <div className="flex min-w-0 items-baseline gap-4">
                    <span className="font-mono text-xs text-[#202522] group-hover:text-[#315c9b]">
                      {r.name}
                    </span>
                    <span className="truncate text-xs text-[#646b67]">
                      {r.description ?? "Repository"}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-[#646b67]">
                    {r.language ?? "Config"} ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
