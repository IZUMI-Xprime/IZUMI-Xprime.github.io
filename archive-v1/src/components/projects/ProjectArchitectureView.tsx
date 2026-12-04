"use client";

import { useState } from "react";
import { Box, GitBranch } from "lucide-react";
import type { DiagramKind } from "@/data/projects";
import { SystemDiagram } from "./SystemDiagram";
import { SystemDiorama3D } from "@/components/three/SystemDiorama3D";

export function ProjectArchitectureView({
  kind,
  accent,
  title,
  caption,
}: {
  kind: DiagramKind;
  accent: string;
  title: string;
  caption: string;
}) {
  const [mode, setMode] = useState<"3d" | "2d">("3d");

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] tracking-[0.2em] text-[#64748b]">
          SYSTEM VISUALIZATION
        </span>
        <div className="inline-flex rounded-lg border border-[#1e293b] bg-[#090d16] p-1">
          <button
            type="button"
            onClick={() => setMode("3d")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-mono text-[11px] transition ${
              mode === "3d"
                ? "bg-[#38e1ff]/15 text-[#38e1ff]"
                : "text-[#929baa] hover:text-[#f5f7fa]"
            }`}
          >
            <Box size={13} /> 3D Model
          </button>
          <button
            type="button"
            onClick={() => setMode("2d")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-mono text-[11px] transition ${
              mode === "2d"
                ? "bg-[#38e1ff]/15 text-[#38e1ff]"
                : "text-[#929baa] hover:text-[#f5f7fa]"
            }`}
          >
            <GitBranch size={13} /> 2D Schematic
          </button>
        </div>
      </div>

      {mode === "3d" ? (
        <SystemDiorama3D kind={kind} accent={accent} title={title} />
      ) : (
        <SystemDiagram kind={kind} accent={accent} />
      )}
      <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#64748b]">{caption}</p>
    </div>
  );
}
