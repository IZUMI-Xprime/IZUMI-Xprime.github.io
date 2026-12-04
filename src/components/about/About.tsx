import { profile } from "@/data/profile";
import { SectionHeading, Reveal } from "@/components/ui/Reveal";
import { Bot, CircuitBoard, BrainCircuit } from "lucide-react";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-20 border-t border-[#d8dad4]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Engineer of complete intelligent systems."
          body="Software perception, real-time control, and hardware — developed together, tested in the field."
        />
        <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5">
            {profile.about.slice(0, 2).map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className="text-[15px] leading-relaxed text-[#58605c]">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.1}>
              <div className="rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] p-6">
                <p className="font-mono text-[11px] tracking-widest text-[#315c9b]">OPERATING MODEL</p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#58605c]">{profile.about[2]}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#58605c]">{profile.about[3]}</p>
              </div>
            </Reveal>
          </div>
          <div className="space-y-4">
            {profile.principles.map((pr, i) => (
              <Reveal key={pr.title} delay={i * 0.07}>
                <div className="card-hover rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] p-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-[2px] bg-[#315c9b]/10 text-[#315c9b]">
                      {i === 0 ? <Bot size={17} /> : i === 1 ? <BrainCircuit size={17} /> : <CircuitBoard size={17} />}
                    </span>
                    <h3 className="text-[15px] font-semibold">{pr.title}</h3>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#58605c]">{pr.body}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <div className="flex flex-wrap gap-2">
                {profile.domains.map((d) => (
                  <span
                    key={d}
                    className="rounded-full border border-[#d8dad4] bg-[#ece9e2] px-3 py-1.5 text-[12px] text-[#58605c]"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
