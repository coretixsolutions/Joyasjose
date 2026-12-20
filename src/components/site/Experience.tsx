import Reveal from "@/components/ui/Reveal";
import { EDUCATION, ROLES } from "@/lib/portfolio";
import SectionIntro from "./SectionIntro";

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-white/10 px-6 py-24 sm:py-28 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <SectionIntro
          index="05"
          label="Experience"
          title={
            <>
              Roles that shaped how I think about{" "}
              <span className="font-serif font-normal italic text-lime">
                growth.
              </span>
            </>
          }
          lead="From web development to SEO, social media, and paid campaigns — each role added a new layer to how I help brands grow."
        />

        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {ROLES.map((r, i) => (
            <Reveal key={r.role} delay={i * 0.05}>
              <article className="group grid gap-3 py-7 sm:grid-cols-[190px_1fr] sm:gap-8 lg:grid-cols-[230px_1fr]">
                <div>
                  <p className="font-mono text-xs text-lime">{r.period}</p>
                  <p className="mt-1.5 text-xs text-muted">{r.location}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-bone transition-colors duration-300 group-hover:text-lime sm:text-xl">
                    {r.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-bone/70">
                    {r.company}
                  </p>
                  {r.type ? (
                    <p className="mt-1.5 inline-flex rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-muted">
                      {r.type}
                    </p>
                  ) : null}
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                    {r.summary}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
            Education
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {EDUCATION.map((e) => (
              <Reveal key={e.degree}>
                <div className="h-full rounded-2xl border border-white/10 bg-panel/60 p-6">
                  <p className="font-mono text-xs text-lime">{e.period}</p>
                  <h3 className="mt-3 text-base font-semibold text-bone">
                    {e.degree}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{e.school}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
