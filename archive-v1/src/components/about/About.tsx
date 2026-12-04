import { profile } from "@/data/profile";
import { SectionHeading, Reveal } from "@/components/ui/Reveal";
import { Bot, CircuitBoard, BrainCircuit } from "lucide-react";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-20 border-t border-[#1e2633]">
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
                <p className="text-[15px] leading-relaxed text-[#c3cad4]">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-[#1e2633] bg-[#11151d] p-6">
                <p className="font-mono text-[11px] tracking-widest text-[#38e1ff]">OPERATING MODEL</p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#c3cad4]">{profile.about[2]}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#929baa]">{profile.about[3]}</p>
              </div>
            </Reveal>
          </div>
          <div className="space-y-4">
            {profile.principles.map((pr, i) => (
              <Reveal key={pr.title} delay={i * 0.07}>
                <div className="card-hover rounded-2xl border border-[#1e2633] bg-[#11151d] p-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#38e1ff]/10 text-[#38e1ff]">
                      {i === 0 ? <Bot size={17} /> : i === 1 ? <BrainCircuit size={17} /> : <CircuitBoard size={17} />}
                    </span>
                    <h3 className="text-[15px] font-semibold">{pr.title}</h3>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#929baa]">{pr.body}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <div className="flex flex-wrap gap-2">
                {profile.domains.map((d) => (
                  <span
                    key={d}
                    className="rounded-full border border-[#1e2633] bg-[#171d28] px-3 py-1.5 text-[12px] text-[#c3cad4]"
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
