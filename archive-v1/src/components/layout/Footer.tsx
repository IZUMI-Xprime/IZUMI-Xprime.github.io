"use client";

import { usePathname } from "next/navigation";
import { LINKEDIN_URL, GITHUB_URL, GITHUB_USERNAME, EMAIL } from "@/data/profile";

export function Footer() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const hrefFor = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  return (
    <footer className="border-t border-[#1e2633] bg-[#090b10]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-mono text-xs tracking-widest text-[#f5f7fa]">
            DARNISH SIVARAJ<span className="text-[#38e1ff]">.3D</span>
          </p>
          <p className="mt-2 max-w-md text-[13px] leading-relaxed text-[#929baa]">
            Robotics · Computer Vision · AWS Cloud AI · Embedded Hardware. Built end to end with verified code on{" "}
            <span className="font-mono text-[#c3cad4]">@{GITHUB_USERNAME}</span>.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-5 text-[13px]">
          <a className="text-[#929baa] transition hover:text-[#38e1ff]" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          {GITHUB_USERNAME ? (
            <a className="text-[#929baa] transition hover:text-[#38e1ff]" href={GITHUB_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
          ) : (
            <a className="text-[#929baa] transition hover:text-[#38e1ff]" href={hrefFor("contact")}>
              GitHub<span className="font-mono text-[11px] text-[#5b6474]"> (on request)</span>
            </a>
          )}
          <a className="text-[#929baa] transition hover:text-[#38e1ff]" href={`mailto:${EMAIL}`}>
            Email
          </a>
          <a className="text-[#929baa] transition hover:text-[#38e1ff]" href={hrefFor("home")}>
            Back to top ↑
          </a>
        </nav>
      </div>
      <div className="border-t border-[#1e2633]">
        <p className="mx-auto max-w-6xl px-5 py-4 font-mono text-[11px] tracking-wide text-[#5b6474] md:px-8">
          © {new Date().getFullYear()} Darnish Sivaraj (@{GITHUB_USERNAME}) · SYS.STATUS: NOMINAL · Verified sources only.
        </p>
      </div>
    </footer>
  );
}
