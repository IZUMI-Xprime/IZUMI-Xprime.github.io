"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { RESUME_PDF_PATH, RESUME_PDF_FILENAME, SITE_BASE_PATH } from "@/lib/utils";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "hardware", label: "Hardware & Reels" },
  { id: "ledger", label: "Experience & Skills" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const routeWithoutBase = pathname.replace(new RegExp(`^${SITE_BASE_PATH}(?=/|$)`), "") || "/";
  const onHome = routeWithoutBase === "/";
  const hrefFor = (id: string) => (onHome ? `#${id}` : `${SITE_BASE_PATH}/#${id}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-[#d8dad4] bg-[#f0efe9]/92 backdrop-blur-xl"
          : "border-b border-transparent bg-[#f0efe9]/70 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-10"
      >
        <a href={hrefFor("home")} className="flex items-center gap-2.5" aria-label="S Darnish — home">
          <span className="h-[7px] w-[7px] bg-[#315c9b]" aria-hidden="true" />
          <span className="text-sm font-medium tracking-tight text-[#202522]">S Darnish</span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-[#646b67] sm:inline">
            / COIMBATORE, IN
          </span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={hrefFor(l.id)}
                className="border-b border-transparent pb-1 text-[13px] text-[#58605c] transition-colors hover:border-[#315c9b] hover:text-[#202522]"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={RESUME_PDF_PATH}
              download={RESUME_PDF_FILENAME}
              className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#202522] underline decoration-[#315c9b] decoration-1 underline-offset-4 transition hover:text-[#315c9b]"
            >
              Resume ↓
            </a>
          </li>
        </ul>

        <button
          className="grid h-9 w-9 place-items-center border border-[#d8dad4] text-[#202522] transition hover:border-[#202522] md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-[#d8dad4] bg-[#f0efe9] md:hidden">
          <ul id="mobile-menu" className="mx-auto max-w-6xl px-5 py-5" aria-label="Mobile">
            {LINKS.map((l) => (
              <li key={l.id} className="border-b border-[#e2e0d8]">
                <a
                  href={hrefFor(l.id)}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base text-[#202522]"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a
                href={RESUME_PDF_PATH}
                download={RESUME_PDF_FILENAME}
                onClick={() => setOpen(false)}
                className="inline-block font-mono text-[11px] uppercase tracking-[0.12em] text-[#202522] underline decoration-[#315c9b] underline-offset-4"
              >
                Download Resume ↓
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
