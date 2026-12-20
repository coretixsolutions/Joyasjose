import Reveal from "@/components/ui/Reveal";
import { SERVICES } from "@/lib/portfolio";
import SectionIntro from "./SectionIntro";

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-t border-white/10 px-6 py-24 sm:py-28 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <SectionIntro
          index="02"
          label="Services"
          title={
            <>
              Everything your brand needs to{" "}
              <span className="font-serif font-normal italic text-lime">
                grow online.
              </span>
            </>
          }
          lead="Strategy, campaigns, and content — handled end to end, or wherever you need an extra pair of hands."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06} className="h-full">
              <article className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-panel/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-lime/40 hover:bg-panel sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs text-lime">
                    0{i + 1}
                  </span>
                  <span
                    aria-hidden
                    className="text-lg text-muted transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                  >
                    ↗
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-bone">
                  {s.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {s.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-medium text-bone/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {s.href ? (
                  <a
                    href={s.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-lime underline-offset-4 transition hover:underline"
                  >
                    Learn more
                    <span aria-hidden>→</span>
                  </a>
                ) : null}
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.3} className="h-full">
            <a
              href="#contact"
              className="group flex h-full flex-col justify-between gap-10 rounded-2xl bg-lime p-6 text-ink transition duration-300 hover:-translate-y-1 hover:bg-[#d6ff85] sm:p-7"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/70">
                Next step
              </span>
              <div>
                <h3 className="text-2xl font-semibold leading-tight tracking-tight">
                  Have a project in mind?
                </h3>
                <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold">
                  Let&apos;s talk
                  <span
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </p>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
