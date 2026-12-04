"use client";

import { useState, type FormEvent } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { LINKEDIN_URL, LINKEDIN_HANDLE, GITHUB_URL, GITHUB_USERNAME, EMAIL } from "@/data/profile";
import { SectionHeading, Reveal } from "@/components/ui/Reveal";

export function Contact() {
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
    if (message.trim().length > 2000) e.message = "Message must be under 2000 characters.";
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
        setServerMsg(j.error ?? "Something went wrong. Please email directly.");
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
    <section id="contact" className="scroll-mt-20 border-t border-[#d8dad4] bg-[#f5f3ee]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          index="08"
          eyebrow="Contact"
          title="Let's build something that works."
          body="Recruiters, collaborators, and fellow engineers — the fastest route is a direct message with the problem you want solved."
        />
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="space-y-3">
              {[
                { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
                { icon: LinkedinIcon, label: "LinkedIn", value: LINKEDIN_HANDLE, href: LINKEDIN_URL },
                { icon: GithubIcon, label: "GitHub", value: `@${GITHUB_USERNAME}`, href: GITHUB_URL },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="card-hover flex items-center gap-4 rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] p-5"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-[2px] bg-[#315c9b]/10 text-[#315c9b]">
                    <Icon size={19} />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] tracking-[0.2em] text-[#646b67]">{label.toUpperCase()}</span>
                    <span className="mt-0.5 block text-[14px] text-[#202522]">{value}</span>
                  </span>
                </a>
              ))}
              <div className="rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] p-5 font-mono text-[11px] leading-relaxed text-[#646b67]">
                <p>RESPONSE.TIME — usually within 48h</p>
                <p className="mt-1">PREFERRED — internships · research · UAV/vision collabs</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={onSubmit} noValidate className="rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] p-6 md:p-8" aria-label="Contact form">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-1.5 block font-mono text-[11px] tracking-wider text-[#58605c]">
                    NAME *
                  </label>
                  <input
                    id="c-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Engineer"
                    autoComplete="name"
                    className="w-full rounded-[2px] border border-[#c3c6bd] bg-[#f5f3ee] px-4 py-3 text-sm text-[#202522] placeholder:text-[#646b67] focus:border-[#315c9b]/60 focus:outline-none"
                  />
                  {errors.name && <p className="mt-1 text-[12px] text-red-400">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="c-email" className="mb-1.5 block font-mono text-[11px] tracking-wider text-[#58605c]">
                    EMAIL *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    autoComplete="email"
                    className="w-full rounded-[2px] border border-[#c3c6bd] bg-[#f5f3ee] px-4 py-3 text-sm text-[#202522] placeholder:text-[#646b67] focus:border-[#315c9b]/60 focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-[12px] text-red-400">{errors.email}</p>}
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="c-msg" className="mb-1.5 block font-mono text-[11px] tracking-wider text-[#58605c]">
                  MESSAGE * <span className="text-[#646b67]">({message.trim().length}/2000)</span>
                </label>
                <textarea
                  id="c-msg"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={6}
                  placeholder="What system are you building, and where can I help?"
                  className="w-full resize-y rounded-[2px] border border-[#c3c6bd] bg-[#f5f3ee] px-4 py-3 text-sm leading-relaxed text-[#202522] placeholder:text-[#646b67] focus:border-[#315c9b]/60 focus:outline-none"
                />
                {errors.message && <p className="mt-1 text-[12px] text-red-400">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={state === "sending"}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-[#315c9b] px-6 py-3.5 text-sm font-semibold text-[#fafaf7] transition hover:bg-[#315c9b] disabled:opacity-60 sm:w-auto"
              >
                {state === "sending" ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                {state === "sending" ? "Transmitting…" : "Send Message"}
              </button>

              {state === "sent" && (
                <p role="status" className="mt-4 flex items-start gap-2 rounded-[2px] border border-emerald-400/25 bg-emerald-400/10 p-3.5 text-[13px] text-emerald-300">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0" /> {serverMsg}
                </p>
              )}
              {state === "error" && (
                <p role="alert" className="mt-4 flex items-start gap-2 rounded-[2px] border border-red-400/25 bg-red-400/10 p-3.5 text-[13px] text-red-300">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" /> {serverMsg}
                </p>
              )}
              <p className="mt-4 font-mono text-[11px] text-[#646b67]">
                Validated client + server side. Messages are logged server-side; wire to Resend/SMTP to email.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
