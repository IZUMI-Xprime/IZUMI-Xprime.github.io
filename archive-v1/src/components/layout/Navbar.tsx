"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, TerminalSquare } from "lucide-react";
import { cx } from "@/lib/utils";

const LINKS = [
  { id: "home", label: "3D Stage" },
  { id: "universe", label: "Career 3D" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";

  // Route-aware anchors: plain "#id" only works on home; elsewhere use "/#id".
  const hrefFor = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [onHome]);

  // Close mobile menu on Escape + lock scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open ]);

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "glass border-b border-[#1e2633]" : "bg-transparent border-b border-transparent"
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8"
      >
        <a href={hrefFor("home")} className="flex items-center gap-2.5" aria-label="Darnish Sivaraj — home">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-[#38e1ff]/35 bg-[#38e1ff]/10 text-[#38e1ff] shadow-[0_0_20px_rgba(56,225,255,0.18)]" aria-hidden="true">
            <TerminalSquare size={17} />
          </span>
          <span className="font-mono text-[13px] tracking-widest text-[#f5f7fa]">
            DARNISH<span className="text-[#38e1ff]">.3D</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={hrefFor(l.id)}
                aria-current={onHome && active === l.id ? "true" : undefined}
                className={cx(
                  "rounded-md px-3 py-2 text-[13px] transition-colors",
                  onHome && active === l.id
                    ? "text-[#38e1ff] bg-[#38e1ff]/10"
                    : "text-[#929baa] hover:text-[#f5f7fa] hover:bg-white/5"
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="ml-2">
            <a
              href={hrefFor("contact")}
              className="rounded-lg border border-[#38e1ff]/40 bg-[#38e1ff]/10 px-4 py-2 text-[13px] font-medium text-[#38e1ff] transition hover:bg-[#38e1ff]/20"
            >
              Hire Me
            </a>
          </li>
        </ul>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-[#1e2633] bg-[#11151d] text-[#f5f7fa] lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div className="glass border-t border-[#1e2633] lg:hidden">
          <ul id="mobile-menu" className="mx-auto max-w-6xl space-y-1 px-5 py-4" aria-label="Mobile">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={hrefFor(l.id)}
                  onClick={() => setOpen(false)}
                  className={cx(
                    "block rounded-lg px-3 py-2.5 text-sm",
                    onHome && active === l.id ? "bg-[#38e1ff]/10 text-[#38e1ff]" : "text-[#929baa]"
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={hrefFor("contact")}
                onClick={() => setOpen(false)}
                className="block rounded-xl border border-[#38e1ff]/40 bg-[#38e1ff]/10 px-4 py-3 text-center text-sm font-medium text-[#38e1ff]"
              >
                Hire Me
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
