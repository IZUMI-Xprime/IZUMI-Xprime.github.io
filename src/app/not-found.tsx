import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative overflow-hidden bg-[#f0efe9] text-[#202522]">
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto flex min-h-[75vh] max-w-3xl flex-col justify-center px-6 py-24 sm:px-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#315c9b]">
          ERR.404 — Coordinate Unmapped
        </p>
        <h1 className="mt-5 font-serif text-4xl font-normal tracking-[-0.025em] text-[#202522] sm:text-6xl">
          This route isn&apos;t in the{" "}
          <span className="font-serif italic font-normal text-[#444b46]">index.</span>
        </h1>
        <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#58605c]">
          The requested page or system slug does not exist. Return to the studio floor to inspect
          the verified builds, flight footage, and hardware schematics.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#202522] px-6 py-3 text-sm font-medium text-[#f0efe9] transition hover:bg-[#315c9b] hover:text-[#f0efe9]"
          >
            <ArrowLeft size={15} /> Return Home
          </Link>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 border border-[#d8dad4] bg-[#fafaf7] px-6 py-3 text-sm text-[#202522] transition hover:border-[#315c9b]/60"
          >
            Browse Selected Work <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
