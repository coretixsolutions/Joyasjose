"use client";

import { motion, useReducedMotion } from "framer-motion";

const LEAD = "Hi, I'm";
const NAME = "Joyas";

function Letters({
  text,
  delay = 0,
  reduce,
  className,
}: {
  text: string;
  delay?: number;
  reduce: boolean | null;
  className?: string;
}) {
  return (
    <>
      {text.split("").map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          className={`inline-block ${className ?? ""}`}
          aria-hidden
          initial={reduce ? undefined : { opacity: 0, y: 14, rotateX: -60 }}
          animate={reduce ? undefined : { opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.5,
            delay: delay + i * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </>
  );
}

export default function Greeting() {
  const reduce = useReducedMotion();

  return (
    <p
      aria-label="Hi, I'm Joyas"
      className="mt-6 flex items-baseline gap-2 text-xl font-medium tracking-[-0.01em] text-bone/90 sm:text-2xl"
    >
      <span className="inline-flex">
        <Letters text={LEAD} reduce={reduce} />
      </span>
      <span className="inline-flex font-serif text-[1.25em] italic text-lime [text-shadow:0_0_28px_rgba(201,245,106,0.35)]">
        <Letters text={NAME} delay={0.22} reduce={reduce} />
      </span>
      <motion.span
        aria-hidden
        className="inline-block origin-bottom-right text-[1.1em]"
        initial={reduce ? undefined : { opacity: 0, scale: 0.6 }}
        animate={reduce ? undefined : { opacity: 1, scale: 1 }}
        transition={{ delay: 0.55, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="inline-block origin-bottom-right animate-wave">👋</span>
      </motion.span>
    </p>
  );
}
