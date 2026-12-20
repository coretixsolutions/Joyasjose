import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";

const STATS = [
  { value: 2, suffix: "+", label: "Years in digital marketing" },
  { value: 4, suffix: "", label: "Roles across SEO, social & paid" },
  { value: 7, suffix: "", label: "Core capabilities" },
  { value: 5, suffix: "", label: "Services offered" },
];

const TAGS = ["Meta Ads", "SEO", "Social Media", "YouTube Marketing"];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 px-6 py-24 sm:py-28 lg:px-10 lg:py-36"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-muted">
              <span className="text-lime">01</span>
              <span className="h-px w-8 bg-white/15" />
              About
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 text-balance text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl lg:text-[2.9rem]">
              A marketer who thinks like a{" "}
              <span className="font-serif font-normal italic text-lime">
                builder.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/10 bg-panel/60 p-5"
                >
                  <Counter
                    to={s.value}
                    suffix={s.suffix}
                    className="text-4xl font-semibold tracking-tight text-lime"
                  />
                  <p className="mt-2 text-sm leading-snug text-muted">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col justify-center gap-6">
          <Reveal>
            <p className="text-lg leading-relaxed text-bone/90 sm:text-xl">
              I&apos;m Joyas Jose, a digital marketer and Meta Ads specialist
              based in Idukki, Kerala, with 2+ years of experience. I help
              brands grow with clear strategy, creative ads, and decisions
              grounded in data.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="leading-relaxed text-muted">
              My path started in computer science. I worked as a Python and
              Django developer before moving into marketing, and that technical
              foundation still shapes how I work: I like systems, testing, and
              numbers I can trust.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="leading-relaxed text-muted">
              Today I work across Meta Ads, SEO, social media, and YouTube
              marketing. I have handled SEO, social media, and paid campaigns
              for businesses — always with one goal: real growth you can
              measure.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-2 flex flex-wrap gap-2">
              {TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-bone/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
