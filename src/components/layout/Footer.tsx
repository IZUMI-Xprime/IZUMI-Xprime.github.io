"use client";

import { usePathname } from "next/navigation";
import { LINKEDIN_URL, GITHUB_URL, GITHUB_USERNAME, EMAIL } from "@/data/profile";

export function Footer() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const hrefFor = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  return (
    <footer className="border-t border-[#d8dad4] bg-[#edeae4]">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="flex items-center gap-2.5">
              <span className="h-[7px] w-[7px] bg-[#315c9b]" aria-hidden="true" />
              <span className="text-sm font-medium tracking-tight text-[#202522]">
                S Darnish (Darnish Sivaraj)
              </span>
            </p>
            <p className="mt-2 max-w-md text-[13px] leading-relaxed text-[#58605c]">
              Robotics &amp; Automation Engineering · PSG College of Technology · Coimbatore, Tamil
              Nadu. Systems are documented as built, bench-tested, or in bring-up — never further than
              the evidence.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em]"
          >
            <a className="text-[#58605c] transition hover:text-[#202522]" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="text-[#58605c] transition hover:text-[#202522]" href={GITHUB_URL} target="_blank" rel="noreferrer">
              @{GITHUB_USERNAME}
            </a>
            <a className="text-[#58605c] transition hover:text-[#202522]" href={`mailto:${EMAIL}`}>
              Email
            </a>
            <a className="text-[#315c9b] transition hover:text-[#202522]" href={hrefFor("home")}>
              Top ↑
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#d8dad4] pt-5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#646b67]">
          <span>© {new Date().getFullYear()} Darnish Sivaraj · Engineering portfolio</span>
          <span>Index of verified systems · hand-built, no templates</span>
        </div>
      </div>
    </footer>
  );
}
