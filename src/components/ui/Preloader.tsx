"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const DURATION = 1600;

const TICKER = [
  "Meta Ads",
  "Performance Marketing",
  "SEO",
  "Social Media",
  "YouTube Marketing",
  "Idukki, Kerala",
];

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [leave, setLeave] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(100);
      setDone(true);
      return;
    }

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 2);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setLeave(true);
      }
    };
    raf = requestAnimationFrame(tick);

    // Fallback for hidden tabs where animation frames can pause.
    const fallback = window.setTimeout(() => {
      setProgress(100);
      setLeave(true);
    }, DURATION + 300);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fallback);
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    if (!leave) return;
    const timer = window.setTimeout(() => {
      setDone(true);
      document.body.style.overflow = "";
    }, 950);
    return () => window.clearTimeout(timer);
  }, [leave]);

  if (done) return null;

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading Joyas Jose's portfolio"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      animate={{
        clipPath: leave ? "inset(0% 0% 100% 0%)" : "inset(0% 0% 0% 0%)",
      }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-ink px-6"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_42%,black,transparent)]" />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-[40%] h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.14] blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -24, 0], y: [0, 18, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-28 -left-20 h-[340px] w-[340px] rounded-full bg-[#6b7cff]/[0.12] blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, 18, 0], y: [0, -16, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-20 top-8 h-[300px] w-[300px] rounded-full bg-lime/[0.08] blur-[110px]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#07080a_92%)]" />
      </div>

      <motion.div
        animate={{ y: leave ? -70 : 0, opacity: leave ? 0 : 1 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="relative flex w-full max-w-sm flex-col items-center pb-10 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <motion.div
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute left-1/2 top-1/2 h-[252px] w-[252px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-lime/25 sm:h-[292px] sm:w-[292px]"
          />
          <motion.div
            aria-hidden
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -inset-5 rounded-[2.4rem] bg-lime/25 blur-2xl"
          />

          <motion.span
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-12 top-5 z-10 rounded-full border border-lime/30 bg-ink/85 px-3 py-1 text-[10px] font-medium text-bone/90 backdrop-blur-md"
          >
            Meta Ads
          </motion.span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.4,
            }}
            className="absolute -right-9 top-16 z-10 rounded-full border border-white/15 bg-ink/85 px-3 py-1 text-[10px] font-medium text-bone/90 backdrop-blur-md"
          >
            SEO
          </motion.span>
          <motion.span
            animate={{ y: [0, -7, 0] }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.8,
            }}
            className="absolute -left-8 bottom-8 z-10 rounded-full border border-white/15 bg-ink/85 px-3 py-1 text-[10px] font-medium text-bone/90 backdrop-blur-md"
          >
            Idukki
          </motion.span>

          <div className="relative h-48 w-[9.5rem] overflow-hidden rounded-2xl border border-lime/40 bg-[radial-gradient(120%_85%_at_50%_30%,rgba(201,245,106,0.24),transparent_60%),linear-gradient(180deg,#151a24_0%,#0b0d12_60%,#07080a_100%)] shadow-[0_30px_70px_-25px_rgba(0,0,0,0.95)] sm:h-56 sm:w-44">
            <div
              aria-hidden
              className="absolute left-1/2 top-[40%] h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/20"
            />
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src="/joyas-portrait-cutout.png"
                alt="Joyas Jose, digital marketer and Meta Ads specialist"
                width={700}
                height={1107}
                priority
                sizes="200px"
                className="absolute bottom-0 left-1/2 h-[94%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_16px_30px_rgba(0,0,0,0.7)] saturate-[1.05]"
              />
            </motion.div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.22, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 font-serif text-4xl italic leading-none text-bone sm:text-5xl"
        >
          Joyas Jose
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36, duration: 0.5 }}
          className="mt-3.5 text-[11px] font-medium uppercase tracking-[0.24em] text-muted"
        >
          Digital Marketer · Meta Ads Specialist
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="mt-9 flex w-full max-w-[250px] items-center gap-3"
        >
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-lime transition-[width] duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="w-10 text-right font-mono text-sm tabular-nums text-lime">
            {progress}%
          </span>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.5 }}
          className="mt-4 text-[10px] uppercase tracking-[0.22em] text-muted/60"
        >
          Loading portfolio
        </motion.p>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-ink/60 py-4">
        <div
          className="flex w-max animate-marquee"
          style={{ animationDuration: "12s" }}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center gap-8 pr-8"
            >
              {TICKER.map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-8 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.24em] text-bone/55"
                >
                  {item}
                  <span className="text-lime">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
