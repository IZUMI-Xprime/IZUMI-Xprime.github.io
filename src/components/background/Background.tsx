import { experience, education, achievements } from "@/data/background";
import { SectionHeading, Reveal } from "@/components/ui/Reveal";
import { Briefcase, GraduationCap, Trophy, MapPin } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-[#d8dad4] bg-[#f0efe9]">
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
              <article className="card-hover grid gap-4 rounded-[2px] border border-[#d8dad4] bg-[#f0efe9]/95 p-6 md:grid-cols-[220px_1fr]">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-[#315c9b]">
                    <Briefcase size={13} /> {e.period}
                  </p>
                  <p className="mt-2 text-[14px] font-semibold text-[#202522]">{e.org}</p>
                  {e.location && (
                    <p className="mt-1 inline-flex items-center gap-1 text-[12px] text-[#58605c]">
                      <MapPin size={11} className="text-[#315c9b]" /> {e.location}
                    </p>
                  )}
                </div>
                <div>
                  <h3 className="text-[16px] font-semibold text-[#202522]">{e.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#444b46]">{e.body}</p>
                  {e.bullets && e.bullets.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {e.bullets.map((b) => (
                        <li key={b} className="flex gap-2 text-[13px] leading-relaxed text-[#58605c]">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#315c9b]" aria-hidden="true" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {e.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] px-2 py-1 font-mono text-[11px] text-[#444b46]"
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
    <section id="education" className="scroll-mt-20 border-t border-[#d8dad4] bg-[#f0efe9]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          index="06"
          eyebrow="Education & Achievements"
          title="Academic foundations and competition highlights."
          body="PSG College of Technology & PSG Polytechnic College academic track alongside national robotics competition and open-source highlights."
        />
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 flex items-center gap-2 font-mono text-[12px] tracking-[0.2em] text-[#58605c]">
              <GraduationCap size={15} className="text-[#315c9b]" /> EDUCATION
            </h3>
            <div className="space-y-4">
              {education.map((e, i) => (
                <Reveal key={e.title} delay={i * 0.06}>
                  <article className="card-hover rounded-[2px] border border-[#d8dad4] bg-[#f0efe9]/95 p-6">
                    <p className="font-mono text-[11px] tracking-wider text-[#315c9b]">{e.period}</p>
                    <h4 className="mt-2 text-[16px] font-semibold text-[#202522]">{e.title}</h4>
                    <p className="text-[13px] text-[#58605c]">{e.org}</p>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[#444b46]">{e.body}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {e.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] px-2 py-1 font-mono text-[11px] text-[#444b46]"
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
            <h3 className="mb-4 flex items-center gap-2 font-mono text-[12px] tracking-[0.2em] text-[#58605c]">
              <Trophy size={15} className="text-[#315c9b]" /> ACHIEVEMENTS &amp; HIGHLIGHTS
            </h3>
            <div className="space-y-4">
              {achievements.map((a, i) => (
                <Reveal key={a.title} delay={i * 0.06}>
                  <article className="card-hover flex gap-4 rounded-[2px] border border-[#d8dad4] bg-[#f0efe9]/95 p-5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[2px] bg-[#315c9b]/10 text-[#315c9b]">
                      <Trophy size={18} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-[15px] font-semibold text-[#202522]">{a.title}</h4>
                        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                          {a.badge}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-[#58605c]">
                        {a.issuer} · {a.period}
                      </p>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#58605c]">{a.note}</p>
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
