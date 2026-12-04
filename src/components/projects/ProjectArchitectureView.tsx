import { GitBranch } from "lucide-react";
import type { DiagramKind } from "@/data/projects";
import { SystemDiagram } from "./SystemDiagram";

export function ProjectArchitectureView({
  kind,
  accent,
  caption,
}: {
  kind: DiagramKind;
  accent: string;
  caption: string;
}) {
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#646b67]">
          <GitBranch size={13} className="text-[#315c9b]" />
          System Schematic
        </span>
      </div>

      <SystemDiagram kind={kind} accent={accent} />
      <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#646b67]">{caption}</p>
    </div>
  );
}
