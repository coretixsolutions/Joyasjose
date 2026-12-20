"use client";

import { useState, type FormEvent } from "react";
import Reveal from "@/components/ui/Reveal";
import { PROFILE } from "@/lib/portfolio";
import SectionIntro from "./SectionIntro";
import SocialLinks from "./SocialLinks";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked by the browser; the address is visible next to the button.
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/10 px-6 py-24 sm:py-28 lg:px-10 lg:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-lime/[0.08] blur-[140px]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <SectionIntro
            index="08"
            label="Contact"
            title={
              <>
                Have a brand to grow?{" "}
                <span className="font-serif font-normal italic text-lime">
                  Let&apos;s talk.
                </span>
              </>
            }
            lead="Tell me about your business and your goals. I usually reply within one business day."
          />

          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-col divide-y divide-white/10 border-y border-white/10">
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted/70">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1 block truncate text-sm text-bone transition hover:text-lime"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="shrink-0 rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium text-bone/80 transition hover:border-lime/50 hover:text-lime"
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <div className="py-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted/70">
                  Phone
                </p>
                <a
                  href={PROFILE.phoneHref}
                  className="mt-1 block text-sm text-bone transition hover:text-lime"
                >
                  {PROFILE.phone}
                </a>
              </div>
              <div className="py-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted/70">
                  LinkedIn
                </p>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 block break-all text-sm text-bone transition hover:text-lime"
                >
                  {PROFILE.linkedinLabel}
                </a>
              </div>
              <div className="py-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted/70">
                  Location
                </p>
                <p className="mt-1 text-sm text-bone">{PROFILE.location}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-8 flex items-center gap-4">
              <span className="text-xs uppercase tracking-[0.18em] text-muted/70">
                Follow
              </span>
              <SocialLinks />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-panel/70 p-6 backdrop-blur-xl sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="text-xs font-medium uppercase tracking-[0.18em] text-muted"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-bone outline-none transition placeholder:text-muted/60 focus:border-lime/60 focus:bg-white/[0.05]"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="text-xs font-medium uppercase tracking-[0.18em] text-muted"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-bone outline-none transition placeholder:text-muted/60 focus:border-lime/60 focus:bg-white/[0.05]"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="text-xs font-medium uppercase tracking-[0.18em] text-muted"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="What are you trying to grow?"
                className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-bone outline-none transition placeholder:text-muted/60 focus:border-lime/60 focus:bg-white/[0.05]"
              />
            </div>

            <button
              type="submit"
              className="group mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-lime px-7 text-sm font-semibold text-ink transition hover:bg-[#d6ff85] sm:w-auto"
            >
              Send message
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </button>
            <p className="mt-3 text-xs text-muted/80">
              This opens your email app with the message ready to send.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
