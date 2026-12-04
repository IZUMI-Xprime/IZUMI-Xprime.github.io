import { skillCategories } from "@/data/skills";
import { SectionHeading, Reveal } from "@/components/ui/Reveal";

const levelStyle: Record<string, string> = {
  core: "border-[#315c9b]/30 bg-[#315c9b]/10 text-[#315c9b]",
  working: "border-[#315c9b]/30 bg-[#315c9b]/10 text-[#315c9b]",
  exploring: "border-[#58605c]/30 bg-[#ece9e2] text-[#58605c]",
};

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-[#d8dad4] bg-[#f0efe9]">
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
              <article className="card-hover flex h-full flex-col rounded-[2px] border border-[#d8dad4] bg-[#f0efe9]/95 p-5">
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-[2px] border border-[#d8dad4] bg-[#ece9e2] text-[#315c9b]">
                    <cat.icon size={18} />
                  </span>
                  <span className={`rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wider ${levelStyle[cat.level]}`}>
                    {cat.levelLabel.toUpperCase()}
                  </span>
                </div>
                <h3 className="mt-4 text-[15px] font-semibold text-[#202522]">{cat.title}</h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#58605c]">{cat.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cat.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] px-2 py-1 font-mono text-[11px] text-[#444b46]"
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
