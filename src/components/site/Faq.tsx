"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { FAQS } from "@/lib/portfolio";
import SectionIntro from "./SectionIntro";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      className="scroll-mt-24 border-t border-white/10 px-6 py-24 sm:py-28 lg:px-10 lg:py-36"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionIntro
            index="06"
            label="FAQ"
            title={
              <>
                Questions people ask{" "}
                <span className="font-serif font-normal italic text-lime">
                  before we start.
                </span>
              </>
            }
            lead="Straight answers about budgets, timelines, and working with a local marketer in Idukki. If your question is not here, send it my way."
          />
        </div>

        <Reveal delay={0.1}>
          <div className="flex flex-col gap-3">
            {FAQS.map((item, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={item.q}
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isOpen
                      ? "border-lime/40 bg-panel"
                      : "border-white/10 bg-panel/40 hover:border-white/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center gap-5 px-5 py-5 text-left sm:px-6"
                  >
                    <span
                      className={`font-mono text-xs ${
                        isOpen ? "text-lime" : "text-muted"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <span
                      className={`flex-1 text-base font-semibold tracking-tight sm:text-lg ${
                        isOpen ? "text-bone" : "text-bone/80"
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      aria-hidden
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-lg leading-none transition-transform duration-300 ${
                        isOpen
                          ? "rotate-45 border-lime/50 text-lime"
                          : "border-white/15 text-muted"
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        id={`faq-panel-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-5 pb-6 pl-14 pr-6 text-sm leading-relaxed text-muted sm:px-6 sm:pl-[4.25rem]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            <p className="mt-2 px-1 text-sm text-muted">
              Still have a question?{" "}
              <a
                href="#contact"
                className="font-medium text-lime underline-offset-4 transition hover:underline"
              >
                Ask me directly
              </a>
              .
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
