"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#toolkit", label: "Toolkit" },
  { href: "#experience", label: "Experience" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
];

export default function Nav() {
  const pathname = usePathname();
  // On subpages, section links must first go back to the home page.
  const base = pathname === "/" ? "" : "/";
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Subpages may not have all sections; scroll state still applies.
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    if (pathname !== "/") return;
    LINKS.filter((link) => link.href.startsWith("#")).forEach((link) => {
      const el = document.getElementById(link.href.slice(1));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-ink/80 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:h-[72px] lg:px-10">
          <a
            href={`${base}#top`}
            className="text-[15px] font-semibold tracking-tight text-bone"
          >
            Joyas Jose<span className="text-lime">.</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => {
              const href = link.href.startsWith("/")
                ? link.href
                : `${base}${link.href}`;
              return (
                <a
                  key={link.href}
                  href={href}
                  className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                    active === link.href
                      ? "text-lime"
                      : "text-muted hover:text-bone"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`${base}#contact`}
              className="hidden h-10 items-center rounded-full bg-bone px-5 text-sm font-semibold text-ink transition hover:bg-lime sm:inline-flex"
            >
              Let&apos;s talk
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-bone md:hidden"
            >
              <span className="relative block h-3.5 w-4">
                <span
                  className={`absolute left-0 top-0 h-[1.5px] w-full bg-current transition-transform duration-300 ${
                    open ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[6px] h-[1.5px] w-full bg-current transition-opacity duration-300 ${
                    open ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[12px] h-[1.5px] w-full bg-current transition-transform duration-300 ${
                    open ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[55] bg-ink/95 px-6 pb-10 pt-24 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href.startsWith("/") ? link.href : `${base}${link.href}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.04 }}
                  className="border-b border-white/10 py-4 text-2xl font-semibold tracking-tight text-bone"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href={`${base}#contact`}
                onClick={() => setOpen(false)}
                className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-lime text-sm font-semibold text-ink"
              >
                Let&apos;s talk
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
