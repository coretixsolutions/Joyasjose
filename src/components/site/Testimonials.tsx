"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { TESTIMONIALS } from "@/lib/portfolio";
import SectionIntro from "./SectionIntro";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");
}

export default function Testimonials() {
  const reduce = useReducedMotion();
  const count = TESTIMONIALS.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + count) % count),
    [count],
  );

  useEffect(() => {
    if (reduce || paused || count < 2) return;
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [reduce, paused, next, count]);

  const containerRef = useRef<HTMLDivElement>(null);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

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
          lead="Words from the businesses and teams I work with. Use the arrows or swipe to move between them."
        />

        <Reveal delay={0.1} className="mt-12">
          <div
            ref={containerRef}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-panel/40 focus:outline-none"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            tabIndex={0}
            onKeyDown={onKeyDown}
            aria-roledescription="carousel"
            aria-label="Testimonials"
          >
            <motion.div
              className="flex"
              animate={{ x: `-${index * 100}%` }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
              }
              drag={reduce ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) next();
                else if (info.offset.x > 80) prev();
              }}
            >
              {TESTIMONIALS.map((t, i) => (
                <article
                  key={`${t.name}-${i}`}
                  className="w-full shrink-0 p-8 sm:p-12 lg:p-16"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${count}`}
                  aria-hidden={i !== index}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      aria-hidden
                      className="font-serif text-6xl leading-[0.8] text-lime/80 sm:text-7xl"
                    >
                      &ldquo;
                    </span>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-lime/30 bg-lime/10 font-mono text-sm font-semibold text-lime">
                      {initials(t.name)}
                    </div>
                  </div>
                  <blockquote className="mt-6 text-lg leading-relaxed text-bone/95 sm:text-xl lg:text-2xl">
                    <p>{t.quote}</p>
                  </blockquote>
                  <figcaption className="mt-10 border-t border-white/10 pt-6">
                    <p className="text-base font-semibold text-bone">{t.name}</p>
                    <p className="mt-1 text-sm text-muted">{t.role}</p>
                  </figcaption>
                </article>
              ))}
            </motion.div>

            <div className="flex items-center justify-between gap-4 border-t border-white/10 px-8 py-5 sm:px-12">
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show testimonial ${i + 1}`}
                    aria-current={i === index}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === index
                        ? "w-8 bg-lime"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-bone/80 transition hover:border-lime/40 hover:text-lime"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-bone/80 transition hover:border-lime/40 hover:text-lime"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
