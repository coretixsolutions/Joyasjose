import Reveal from "@/components/ui/Reveal";
import { TESTIMONIALS } from "@/lib/portfolio";
import SectionIntro from "./SectionIntro";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 border-t border-white/10 px-6 py-24 sm:py-28 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <SectionIntro
          index="06"
          label="Testimonials"
          title={
            <>
              What clients say about{" "}
              <span className="font-serif font-normal italic text-lime">
                working together.
              </span>
            </>
          }
          lead="Words from the businesses I work with. The cards marked Sample are placeholders and will be replaced with real client reviews."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={`${t.name}-${i}`} delay={i * 0.08} className="h-full">
              <figure className="flex h-full flex-col rounded-2xl border border-white/10 bg-panel/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-lime/40 hover:bg-panel sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span
                    aria-hidden
                    className="font-serif text-5xl leading-[0.8] text-lime/70"
                  >
                    &ldquo;
                  </span>
                  {t.sample ? (
                    <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                      Sample
                    </span>
                  ) : null}
                </div>
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-bone/90">
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-sm font-semibold text-bone">{t.name}</p>
                  <p className="mt-0.5 text-xs text-muted">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
