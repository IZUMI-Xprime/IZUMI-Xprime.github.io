import { profile } from "@/data/profile";
import { SectionHeading, Reveal } from "@/components/ui/Reveal";

export function Workflow() {
  return (
    <section aria-label="Engineering workflow" className="border-t border-[#d8dad4] bg-[#f5f3ee]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <SectionHeading
          index="04"
          eyebrow="Engineering Workflow"
          title="Idea → optimized machine."
          body="The pipeline every build follows — from field problem to measured, optimized hardware running in the real world."
        />
        <div className="relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-[#315c9b]/60 via-[#d8dad4] to-transparent md:left-0 md:top-[19px] md:bottom-auto md:h-px md:w-full md:bg-gradient-to-r" aria-hidden />
          <ol className="grid gap-6 md:grid-cols-6 md:gap-4">
            {profile.workflow.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.06}>
                <li className="relative pl-12 md:pl-0 md:pt-12">
                  <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-[2px] border border-[#315c9b]/30 bg-[#f5f3ee] font-mono text-[11px] text-[#315c9b] md:top-0">
                    {s.step}
                  </span>
                  <h3 className="font-mono text-[12px] tracking-[0.2em] text-[#202522]">{s.title.toUpperCase()}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#58605c]">{s.body}</p>
                  {i < profile.workflow.length - 1 && (
                    <span className="absolute left-[52px] top-4 hidden font-mono text-[#c3c6bd] md:block md:left-auto md:right-[-14px] md:top-[14px]" aria-hidden>
                      →
                    </span>
                  )}
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
