import { experience, education, achievements } from "@/data/background";
import { SectionHeading, Reveal } from "@/components/ui/Reveal";
import { Briefcase, GraduationCap, Trophy, MapPin } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-[#151e2e] bg-[#05070d]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          index="05"
          eyebrow="Internship & Experience"
          title="Industrial assembly, tooling, and leadership."
          body="Hands-on manufacturing and engineering experience across wind turbine gearbox assembly, precision tooling, and student entrepreneurship."
        />
        <div className="space-y-4">
          {experience.map((e, i) => (
            <Reveal key={`${e.org}-${e.period}`} delay={i * 0.05}>
              <article className="card-hover grid gap-4 rounded-2xl border border-[#1a2436] bg-[#0a0f1a]/95 p-6 md:grid-cols-[220px_1fr]">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-[#38e1ff]">
                    <Briefcase size={13} /> {e.period}
                  </p>
                  <p className="mt-2 text-[14px] font-semibold text-[#f5f7fa]">{e.org}</p>
                  {e.location && (
                    <p className="mt-1 inline-flex items-center gap-1 text-[12px] text-[#64748b]">
                      <MapPin size={11} className="text-[#38e1ff]" /> {e.location}
                    </p>
                  )}
                </div>
                <div>
                  <h3 className="text-[16px] font-semibold text-[#f5f7fa]">{e.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#cbd5e1]">{e.body}</p>
                  {e.bullets && e.bullets.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {e.bullets.map((b) => (
                        <li key={b} className="flex gap-2 text-[13px] leading-relaxed text-[#94a3b8]">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#38e1ff]" aria-hidden="true" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {e.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-[#1a2436] bg-[#050810] px-2 py-1 font-mono text-[11px] text-[#cbd5e1]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 border-t border-[#151e2e] bg-[#070a12]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          index="06"
          eyebrow="Education & Achievements"
          title="Academic foundations and competition highlights."
          body="PSG College of Technology & PSG Polytechnic College academic track alongside national robotics competition and open-source highlights."
        />
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 flex items-center gap-2 font-mono text-[12px] tracking-[0.2em] text-[#94a3b8]">
              <GraduationCap size={15} className="text-[#38e1ff]" /> EDUCATION
            </h3>
            <div className="space-y-4">
              {education.map((e, i) => (
                <Reveal key={e.title} delay={i * 0.06}>
                  <article className="card-hover rounded-2xl border border-[#1a2436] bg-[#0a0f1a]/95 p-6">
                    <p className="font-mono text-[11px] tracking-wider text-[#38e1ff]">{e.period}</p>
                    <h4 className="mt-2 text-[16px] font-semibold text-[#f5f7fa]">{e.title}</h4>
                    <p className="text-[13px] text-[#94a3b8]">{e.org}</p>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[#cbd5e1]">{e.body}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {e.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-[#1a2436] bg-[#050810] px-2 py-1 font-mono text-[11px] text-[#cbd5e1]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 flex items-center gap-2 font-mono text-[12px] tracking-[0.2em] text-[#94a3b8]">
              <Trophy size={15} className="text-[#38e1ff]" /> ACHIEVEMENTS &amp; HIGHLIGHTS
            </h3>
            <div className="space-y-4">
              {achievements.map((a, i) => (
                <Reveal key={a.title} delay={i * 0.06}>
                  <article className="card-hover flex gap-4 rounded-2xl border border-[#1a2436] bg-[#0a0f1a]/95 p-5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#38e1ff]/10 text-[#38e1ff]">
                      <Trophy size={18} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-[15px] font-semibold text-[#f5f7fa]">{a.title}</h4>
                        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                          {a.badge}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-[#64748b]">
                        {a.issuer} · {a.period}
                      </p>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#94a3b8]">{a.note}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
