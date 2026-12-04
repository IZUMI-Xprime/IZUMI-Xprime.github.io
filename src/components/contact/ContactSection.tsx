"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { EMAIL, GITHUB_URL, GITHUB_USERNAME, LINKEDIN_HANDLE, LINKEDIN_URL } from "@/data/profile";
import { RESUME_PDF_FILENAME, RESUME_PDF_PATH } from "@/lib/utils";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");

  const validate = () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = "Enter a valid email address.";
    if (message.trim().length < 10) e.message = "Message must be at least 10 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setState("sending");
    setServerMsg("");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
      });
      const j = await r.json();
      if (!r.ok) {
        setState("error");
        setServerMsg(j.error ?? "Unable to send. Email directly.");
        return;
      }
      setState("sent");
      setServerMsg(j.message ?? "Message received.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setState("error");
      setServerMsg("Network error. Please email directly.");
    }
  };

  return (
    <section id="contact" className="hairline-t bg-[#f5f3ee] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#646b67]">
              08 / Direct Contact
            </p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.02] tracking-[-0.025em] text-[#202522] sm:text-5xl">
              Let&apos;s build machines that{" "}
              <span className="font-editorial italic font-normal text-[#315c9b]">see, fly,</span> and work.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#58605c]">
              Seeking core robotics, autonomous systems, computer vision, and embedded hardware roles or
              research collaborations.
            </p>

            <div className="hairline-t mt-10 divide-y divide-[#d8dad4] font-mono text-xs">
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center justify-between py-3.5 text-[#202522] transition hover:text-[#315c9b]"
              >
                <span className="text-[#646b67]">EMAIL</span>
                <span>{EMAIL} ↗</span>
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-3.5 text-[#202522] transition hover:text-[#315c9b]"
              >
                <span className="text-[#646b67]">LINKEDIN</span>
                <span>{LINKEDIN_HANDLE} ↗</span>
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-3.5 text-[#202522] transition hover:text-[#315c9b]"
              >
                <span className="text-[#646b67]">GITHUB</span>
                <span>@{GITHUB_USERNAME} ↗</span>
              </a>
              <a
                href={RESUME_PDF_PATH}
                download={RESUME_PDF_FILENAME}
                className="flex items-center justify-between py-3.5 text-[#202522] transition hover:text-[#315c9b]"
              >
                <span className="text-[#646b67]">RESUME</span>
                <span>Download PDF ↓</span>
              </a>
            </div>
          </div>

          <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Contact form">
            <div>
              <label htmlFor="c-name" className="block font-mono text-[10px] tracking-[0.2em] text-[#646b67]">
                YOUR NAME
              </label>
              <input
                id="c-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Engineer"
                className="mt-2 w-full border-b border-[#d8dad4] bg-transparent pb-3 text-sm text-[#202522] placeholder:text-[#8a918c] focus:border-[#315c9b] focus:outline-none"
              />
              {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="c-email" className="block font-mono text-[10px] tracking-[0.2em] text-[#646b67]">
                EMAIL ADDRESS
              </label>
              <input
                id="c-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-2 w-full border-b border-[#d8dad4] bg-transparent pb-3 text-sm text-[#202522] placeholder:text-[#8a918c] focus:border-[#315c9b] focus:outline-none"
              />
              {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="c-msg" className="block font-mono text-[10px] tracking-[0.2em] text-[#646b67]">
                PROJECT OR ROLE
              </label>
              <textarea
                id="c-msg"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                placeholder="Tell me about the system or team..."
                className="mt-2 w-full resize-y border-b border-[#d8dad4] bg-transparent pb-3 text-sm text-[#202522] placeholder:text-[#8a918c] focus:border-[#315c9b] focus:outline-none"
              />
              {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={state === "sending"}
              className="inline-flex items-center gap-2 rounded-[2px] bg-[#202522] px-7 py-3 text-sm font-medium text-[#f0efe9] transition hover:bg-[#315c9b] disabled:opacity-60"
            >
              {state === "sending" ? <Loader2 size={15} className="animate-spin" /> : null}
              {state === "sending" ? "Sending..." : "Send Message"}
              <ArrowUpRight size={15} />
            </button>

            {state === "sent" && (
              <p role="status" className="flex items-center gap-2 text-xs text-emerald-400">
                <CheckCircle2 size={14} /> {serverMsg}
              </p>
            )}
            {state === "error" && (
              <p role="alert" className="flex items-center gap-2 text-xs text-rose-400">
                <AlertCircle size={14} /> {serverMsg}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
