"use client";

import { useCallback, useState } from "react";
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
  const [order, setOrder] = useState<number[]>(() =>
    TESTIMONIALS.map((_, i) => i),
  );

  const next = useCallback(() => {
    setOrder((prev) => [...prev.slice(1), prev[0]]);
  }, []);

  const prev = useCallback(() => {
    setOrder((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  }, []);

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
          lead="Words from the businesses and teams I work with. Drag the top card away to see the next one."
        />

        <Reveal delay={0.1} className="mt-12">
          <div
            className="relative mx-auto max-w-3xl focus:outline-none"
            tabIndex={0}
            onKeyDown={onKeyDown}
            aria-roledescription="carousel"
            aria-label="Testimonials"
          >
            <div className="relative">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-6 -z-10 rounded-[40px] bg-lime/5 blur-3xl"
              />
              <div className="grid">
              {order.map((idx, pos) => {
                const t = TESTIMONIALS[idx];
                const isTop = pos === 0;
                const depth = Math.min(pos, 2);
                return (
                  <motion.article
                    key={idx}
                    className="col-start-1 row-start-1"
                    style={{ zIndex: count - pos }}
                    initial={false}
                    animate={{
                      scale: 1 - depth * 0.05,
                      y: depth * 20,
                      opacity: pos > 2 ? 0 : 1,
                    }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 300, damping: 30 }
                    }
                    drag={isTop && !reduce ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.7}
                    whileDrag={{ scale: 1.02, cursor: "grabbing" }}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -120) next();
                      else if (info.offset.x > 120) prev();
                    }}
                    aria-roledescription="slide"
                    aria-label={`${pos + 1} of ${count}`}
                    aria-hidden={!isTop}
                  >
                    <figure
                      className={`flex h-full flex-col rounded-3xl border p-8 sm:p-12 ${
                        isTop
                          ? "cursor-grab border-lime/30 bg-panel shadow-[0_24px_80px_-24px_rgba(201,245,106,0.25)] active:cursor-grabbing"
                          : "border-white/10 bg-panel/70"
                      }`}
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
                      <blockquote className="mt-6 flex-1 font-serif text-lg italic leading-relaxed text-bone/95 sm:text-xl lg:text-[1.35rem]">
                        <p>{t.quote}</p>
                      </blockquote>
                      <figcaption className="mt-10 border-t border-white/10 pt-6">
                        <p className="text-base font-semibold text-bone">
                          {t.name}
                        </p>
                        <p className="mt-1 text-sm text-muted">{t.role}</p>
                      </figcaption>
                    </figure>
                  </motion.article>
                );
              })}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() =>
                      setOrder((prev) => {
                        const at = prev.indexOf(i);
                        return [...prev.slice(at), ...prev.slice(0, at)];
                      })
                    }
                    aria-label={`Show testimonial ${i + 1}`}
                    aria-current={order[0] === i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      order[0] === i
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
