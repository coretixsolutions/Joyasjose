import { PROCESS_STEPS } from "@/lib/portfolio";
import { SITE_URL } from "@/lib/site";
import type { ServicePage } from "@/lib/content";
import Footer from "./Footer";
import Nav from "./Nav";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-[18px] w-[18px]" fill="none">
      <path
        fill="currentColor"
        d="M12.04 2.1a9.85 9.85 0 0 0-8.48 14.86L2.2 21.8l4.97-1.3a9.85 9.85 0 1 0 4.87-18.4zm0 1.8a8.05 8.05 0 1 1-4.1 14.98l-.3-.18-2.93.77.78-2.86-.19-.3A8.05 8.05 0 0 1 12.04 3.9zm-3.5 4.02c-.19 0-.49.07-.75.35-.26.28-.99.97-.99 2.36 0 1.4.99 2.74 1.13 2.93.14.19 1.9 3.02 4.72 4.1 2.34.9 2.82.72 3.33.67.51-.05 1.64-.67 1.87-1.32.23-.65.23-1.2.16-1.32-.07-.12-.26-.19-.55-.33-.28-.14-1.64-.81-1.9-.9-.25-.09-.44-.14-.62.14-.19.28-.71.9-.87 1.08-.16.19-.32.21-.6.07-.28-.14-1.17-.43-2.23-1.38-.82-.74-1.38-1.65-1.54-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.5.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.62-1.51-.86-2.06-.22-.54-.45-.47-.62-.48h-.48z"
      />
    </svg>
  );
}

export default function ServiceLanding({
  page,
  other,
}: {
  page: ServicePage;
  other: { href: string; title: string; description: string };
}) {
  const url = `${SITE_URL}${page.path}`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.h1,
        serviceType: page.serviceType,
        description: page.description,
        url,
        provider: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: "Joyas Jose",
          url: `${SITE_URL}/`,
        },
        areaServed: [
          { "@type": "City", name: "Idukki" },
          { "@type": "AdministrativeArea", name: "Kerala" },
          { "@type": "Country", name: "India" },
        ],
        availableLanguage: ["English", "Malayalam"],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.metaTitle,
            item: url,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: page.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
        }}
      />
      <Nav />
      <main id="main" className="relative z-10">
        <section className="relative overflow-hidden px-6 pb-20 pt-32 sm:pt-36 lg:px-10 lg:pb-24 lg:pt-40">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
            <div className="absolute -top-48 right-[-8%] h-[520px] w-[520px] rounded-full bg-lime/[0.09] blur-[140px]" />
          </div>

          <div className="relative mx-auto max-w-4xl">
            <nav aria-label="Breadcrumb" className="text-xs text-muted">
              <ol className="flex items-center gap-2">
                <li>
                  <a href="/" className="transition hover:text-lime">
                    Home
                  </a>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-bone/80">
                  {page.metaTitle.replace(/ in Idukki & Kerala$/, "")}
                </li>
              </ol>
            </nav>

            <p className="mt-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-muted">
              <span className="text-lime">Service</span>
              <span className="h-px w-8 bg-white/15" />
              Idukki · Kerala
            </p>

            <h1 className="mt-5 text-balance text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-bone">
              {page.h1}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {page.lead}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/#contact"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-7 text-sm font-semibold text-ink transition hover:bg-[#d6ff85]"
              >
                Start a conversation
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
              <a
                href="https://wa.me/919778322717"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-7 text-sm font-medium text-bone transition hover:border-lime/50 hover:text-lime"
              >
                <WhatsAppIcon />
                WhatsApp me
              </a>
            </div>

            <div className="mt-12 space-y-4 border-t border-white/10 pt-8">
              {page.intro.map((p) => (
                <p key={p} className="leading-relaxed text-bone/85">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 px-6 py-20 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
              What{" "}
              <span className="font-serif font-normal italic text-lime">
                is included
              </span>
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.includes.map((item, i) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-panel/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-lime/40"
                >
                  <span className="font-mono text-xs text-lime">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-bone">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 px-6 py-20 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
              How the{" "}
              <span className="font-serif font-normal italic text-lime">
                work runs
              </span>
            </h2>
            <ol className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {PROCESS_STEPS.map((step, i) => (
                <li key={step.title} className="grid gap-2 py-6 sm:grid-cols-[140px_1fr] sm:gap-8">
                  <span className="font-mono text-xs text-lime">
                    Step 0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-bone">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-white/10 px-6 py-20 lg:px-10 lg:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
              Common{" "}
              <span className="font-serif font-normal italic text-lime">
                questions
              </span>
            </h2>
            <div className="flex flex-col gap-3">
              {page.faqs.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-white/10 bg-panel/40 px-5 py-4 open:border-lime/40 open:bg-panel sm:px-6"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold tracking-tight text-bone">
                    {item.q}
                    <span
                      aria-hidden
                      className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/15 text-muted transition group-open:rotate-45 group-open:border-lime/50 group-open:text-lime"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 px-6 py-16 lg:px-10 lg:py-20">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-muted">
                Also from Joyas
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-bone sm:text-2xl">
                {other.title}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                {other.description}
              </p>
            </div>
            <a
              href={other.href}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-lime/40 px-6 text-sm font-medium text-lime transition hover:bg-lime hover:text-ink sm:self-auto"
            >
              View service
              <span aria-hidden>→</span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
