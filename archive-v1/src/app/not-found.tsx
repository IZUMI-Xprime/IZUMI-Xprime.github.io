import Link from "next/link";
import { TerminalSquare, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative overflow-hidden">
      <div className="bg-blueprint absolute inset-0" aria-hidden />
      <div className="relative mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 py-24 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-2xl border border-[#38e1ff]/30 bg-[#38e1ff]/10 text-[#38e1ff]">
          <TerminalSquare size={26} />
        </span>
        <p className="mt-6 font-mono text-xs tracking-[0.3em] text-[#38e1ff]">ERR.404 — WAYPOINT NOT FOUND</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          This coordinate doesn&apos;t exist.
        </h1>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#929baa]">
          The route you requested isn&apos;t on the mission plan. Return to base and continue exploring verified
          engineering systems.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#38e1ff] px-6 py-3 text-sm font-semibold text-[#06121a] hover:bg-[#7dedff]"
          >
            <ArrowLeft size={16} /> Back to base
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-[#2a3547] bg-[#11151d] px-6 py-3 text-sm text-[#f5f7fa] hover:border-[#38e1ff]/40"
          >
            View projects
          </Link>
        </div>
      </div>
    </div>
  );
}
