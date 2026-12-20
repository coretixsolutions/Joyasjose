const ITEMS = [
  "Meta Ads",
  "Performance Marketing",
  "SEO",
  "Social Media Marketing",
  "Social Media Management",
  "YouTube Marketing",
  "Python / Django",
  "Campaign Strategy",
];

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-5">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center gap-10 pr-10"
          >
            {ITEMS.map((item) => (
              <span
                key={item}
                className="flex items-center gap-10 whitespace-nowrap text-sm font-medium uppercase tracking-[0.22em] text-bone/70"
              >
                {item}
                <span className="text-lime">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
