import { skillCategories } from "@/data/skills";
import { SectionHeading, Reveal } from "@/components/ui/Reveal";

const levelStyle: Record<string, string> = {
  core: "border-[#38e1ff]/30 bg-[#38e1ff]/10 text-[#38e1ff]",
  working: "border-[#4f7cff]/30 bg-[#4f7cff]/10 text-[#9db4ff]",
  exploring: "border-[#929baa]/30 bg-white/5 text-[#929baa]",
};

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-[#151e2e] bg-[#070a12]">
      <div className="bg-blueprint-faint mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title="Core stack across software, vision, and hardware."
          body="Directly aligned with my engineering workbench — programming & CV frameworks, embedded & kinematic control, power electronics PCB design, and 3D mechanical CAD."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.id} delay={(i % 4) * 0.06}>
              <article className="card-hover flex h-full flex-col rounded-2xl border border-[#1a2436] bg-[#0a0f1a]/95 p-5">
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#1a2436] bg-[#101827] text-[#38e1ff]">
                    <cat.icon size={18} />
                  </span>
                  <span className={`rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wider ${levelStyle[cat.level]}`}>
                    {cat.levelLabel.toUpperCase()}
                  </span>
                </div>
                <h3 className="mt-4 text-[15px] font-semibold text-[#f5f7fa]">{cat.title}</h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#94a3b8]">{cat.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cat.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-[#1a2436] bg-[#050810] px-2 py-1 font-mono text-[11px] text-[#cbd5e1]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
