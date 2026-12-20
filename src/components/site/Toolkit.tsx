"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SectionIntro from "./SectionIntro";

const CATS = ["All", "Paid", "Organic", "Technical"] as const;
type Cat = (typeof CATS)[number];

const SKILLS: { name: string; category: Exclude<Cat, "All">; desc: string }[] = [
  {
    name: "Meta Ads",
    category: "Paid",
    desc: "Campaign structure, audience research, creative testing, and budget optimization on Facebook and Instagram.",
  },
  {
    name: "Performance Marketing",
    category: "Paid",
    desc: "Paid social campaigns built around clear goals and measured against real outcomes.",
  },
  {
    name: "SEO",
    category: "Organic",
    desc: "Technical checks, keyword research, and on-page optimization that improve search visibility.",
  },
  {
    name: "Social Media Marketing",
    category: "Organic",
    desc: "Content planning and campaigns that build an audience and keep it engaged.",
  },
  {
    name: "Social Media Management",
    category: "Organic",
    desc: "Day-to-day publishing, community engagement, and a consistent brand voice.",
  },
  {
    name: "YouTube Marketing",
    category: "Organic",
    desc: "Channel optimization, video SEO, and promotion that grow watch time and reach.",
  },
  {
    name: "Python / Django",
    category: "Technical",
    desc: "Backend development skills from hands-on projects and professional experience.",
  },
];

export default function Toolkit() {
  const [cat, setCat] = useState<Cat>("All");
  const shown = SKILLS.filter((s) => cat === "All" || s.category === cat);

  return (
    <section
      id="toolkit"
      className="scroll-mt-24 border-t border-white/10 px-6 py-24 sm:py-28 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            index="04"
            label="Toolkit"
            title={
              <>
                Skills I use to{" "}
                <span className="font-serif font-normal italic text-lime">
                  move the numbers.
                </span>
              </>
            }
          />
          <Reveal delay={0.1}>
            <div
              role="group"
              aria-label="Filter skills by category"
              className="flex flex-wrap gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1"
            >
              {CATS.map((c) => {
                const selected = cat === c;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setCat(c)}
                    className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                      selected ? "text-ink" : "text-muted hover:text-bone"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="toolkit-pill"
                        className="absolute inset-0 rounded-full bg-lime"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                      />
                    )}
                    <span className="relative z-10">{c}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((s) => (
            <motion.article
              layout
              key={s.name}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col rounded-2xl border border-white/10 bg-panel/60 p-6 transition-colors hover:border-lime/30 hover:bg-panel"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime">
                {s.category}
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-bone">
                {s.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {s.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
