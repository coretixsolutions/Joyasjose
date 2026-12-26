import Image from "next/image";
import Greeting from "@/components/ui/Greeting";
import Reveal from "@/components/ui/Reveal";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-6 pb-20 pt-32 sm:pt-36 lg:px-10 lg:pb-28 lg:pt-40"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-48 right-[-8%] h-[560px] w-[560px] rounded-full bg-lime/[0.09] blur-[140px]" />
        <div className="absolute bottom-[-30%] left-[-12%] h-[460px] w-[460px] rounded-full bg-[#6b7cff]/[0.08] blur-[150px]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div>
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-bone/90">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
                </span>
                Available for new projects
              </span>
            </div>
          </Reveal>

          <Greeting />

          <Reveal delay={0.08}>
            <h1 className="mt-4 text-balance text-[clamp(2.4rem,5.4vw,4.4rem)] font-semibold leading-[1] tracking-[-0.03em] text-bone">
              Digital Marketer &{" "}
              <span className="font-serif font-normal italic tracking-[-0.01em] text-lime">
                Meta Ads Specialist
              </span>{" "}
              in Idukki
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              <span className="font-serif text-lg italic text-bone sm:text-xl">
                I turn ad spend into measurable growth.
              </span>{" "}
              I plan, run, and optimize campaigns across Meta, search, and
              social for businesses in Idukki, Kerala — with one goal: results
              you can measure.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-7 text-sm font-semibold text-ink transition hover:bg-[#d6ff85]"
              >
                Start a conversation
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
              <a
                href="#services"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 px-7 text-sm font-medium text-bone transition hover:border-lime/50 hover:text-lime"
              >
                Explore services
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-8 flex items-center gap-4">
              <span className="text-xs uppercase tracking-[0.18em] text-muted/70">
                Follow
              </span>
              <SocialLinks />
            </div>
          </Reveal>

          <Reveal delay={0.36}>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-3 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-muted/70">
                  Focus
                </dt>
                <dd className="mt-1 text-bone/90">Meta Ads · SEO · Social</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-muted/70">
                  Based in
                </dt>
                <dd className="mt-1 text-bone/90">Idukki, Kerala</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-muted/70">
                  Experience
                </dt>
                <dd className="mt-1 text-bone/90">2+ years · 4 roles</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.15} y={32}>
          <div className="relative mx-auto w-full max-w-[420px]">
            <div
              aria-hidden
              className="absolute -inset-6 rounded-[2.75rem] bg-lime/10 blur-3xl"
            />
            <div
              aria-hidden
              className="absolute -left-3 -top-3 h-28 w-28 rounded-tl-[2rem] border-l-2 border-t-2 border-lime/60"
            />
            <div
              aria-hidden
              className="absolute -bottom-3 -right-3 h-28 w-28 rounded-br-[2rem] border-b-2 border-r-2 border-lime/60"
            />

            <figure className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-panel shadow-[0_50px_110px_-40px_rgba(0,0,0,0.95)]">
              <div className="relative aspect-[4/5] overflow-hidden bg-[radial-gradient(120%_85%_at_50%_28%,rgba(201,245,106,0.22),transparent_60%),linear-gradient(180deg,#151a24_0%,#0b0d12_60%,#07080a_100%)]">
                <div
                  aria-hidden
                  className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_45%,black,transparent)]"
                />
                <div
                  aria-hidden
                  className="absolute left-1/2 top-[36%] h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.2] blur-3xl"
                />
                <div
                  aria-hidden
                  className="absolute left-1/2 top-[38%] h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/15"
                />
                <div
                  aria-hidden
                  className="absolute left-1/2 top-[38%] h-[60%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/10"
                />
                <Image
                  src="/joyas-portrait-cutout.png"
                  alt="Portrait of Joyas Jose"
                  width={700}
                  height={1107}
                  priority
                  sizes="(min-width: 1024px) 420px, 90vw"
                  className="absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.7)] saturate-[1.05] transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink via-ink/80 to-transparent"
                />

                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-lime/40 bg-ink/70 px-3 py-1.5 text-[11px] font-medium text-bone backdrop-blur-md">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
                    </span>
                    Open to projects
                  </span>
                  <span className="rounded-full border border-white/20 bg-ink/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-bone/85 backdrop-blur-md">
                    Idukki · Kerala
                  </span>
                </div>

                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-lime">
                      01 — Digital Marketer
                    </p>
                    <p className="mt-2 font-serif text-3xl italic leading-none text-bone sm:text-[2.1rem]">
                      Joyas Jose
                    </p>
                    <p className="mt-2.5 text-xs text-bone/75">
                      Meta Ads Specialist · Idukki, Kerala
                    </p>
                  </div>
                  <a
                    href="#contact"
                    aria-label="Start a conversation with Joyas Jose"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-lime/40 bg-lime/15 text-lg text-lime backdrop-blur-md transition duration-300 group-hover:bg-lime group-hover:text-ink"
                  >
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  </a>
                </figcaption>
              </div>

              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime/70 to-transparent"
              />
            </figure>

            <div className="animate-float absolute -right-4 top-1/3 hidden items-center gap-3 rounded-2xl border border-white/10 bg-ink/85 px-4 py-3 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:flex">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime text-sm font-semibold text-ink">
                2+
              </span>
              <span className="text-[11px] leading-snug text-bone/85">
                Years in
                <br />
                digital marketing
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
