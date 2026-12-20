"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { PROCESS_STEPS } from "@/lib/portfolio";
import SectionIntro from "./SectionIntro";

export default function Process() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="process"
      className="scroll-mt-24 border-t border-white/10 px-6 py-24 sm:py-28 lg:px-10 lg:py-36"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionIntro
            index="03"
            label="Process"
            title={
              <>
                A clear path from spend to{" "}
                <span className="font-serif font-normal italic text-lime">
                  results.
                </span>
              </>
            }
            lead="No black boxes. Every project follows the same simple loop, so you always know what is happening and why."
          />
        </div>

        <Reveal delay={0.1}>
          <div className="flex flex-col gap-3">
            {PROCESS_STEPS.map((step, i) => {
              const open = active === i;
              return (
                <div
                  key={step.title}
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    open
                      ? "border-lime/40 bg-panel"
                      : "border-white/10 bg-panel/40 hover:border-white/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActive(open ? -1 : i)}
                    aria-expanded={open}
                    className="flex w-full items-center gap-5 px-5 py-5 text-left sm:px-6"
                  >
                    <span
                      className={`font-mono text-xs ${
                        open ? "text-lime" : "text-muted"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <span
                      className={`flex-1 text-base font-semibold tracking-tight sm:text-lg ${
                        open ? "text-bone" : "text-bone/80"
                      }`}
                    >
                      {step.title}
                    </span>
                    <span
                      aria-hidden
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-lg leading-none transition-transform duration-300 ${
                        open
                          ? "rotate-45 border-lime/50 text-lime"
                          : "border-white/15 text-muted"
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <div className="px-5 pb-6 pl-14 pr-6 sm:px-6 sm:pl-[4.25rem]">
                          <p className="text-sm leading-relaxed text-muted">
                            {step.body}
                          </p>
                          <p className="mt-3 text-xs text-lime/90">
                            <span className="font-medium uppercase tracking-wider">
                              Output:
                            </span>{" "}
                            {step.output}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
