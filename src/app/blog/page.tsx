import type { Metadata } from "next";
import Footer from "@/components/site/Footer";
import Nav from "@/components/site/Nav";
import { BLOG_POSTS } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog — Practical Marketing Notes for Kerala Businesses",
  description:
    "Simple, practical guides on Meta Ads, SEO and digital marketing for small businesses in Idukki and across Kerala, written by Joyas Jose.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/blog",
    title: "Blog — Practical Marketing Notes for Kerala Businesses",
    description:
      "Simple, practical guides on Meta Ads, SEO and digital marketing for small businesses in Idukki and across Kerala, written by Joyas Jose.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — Practical Marketing Notes for Kerala Businesses",
    description:
      "Simple, practical guides on Meta Ads, SEO and digital marketing for small businesses in Idukki and across Kerala, written by Joyas Jose.",
  },
};

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": `${SITE_URL}/blog#blog`,
      url: `${SITE_URL}/blog`,
      name: "Joyas Jose — Marketing Notes",
      description:
        "Practical guides on Meta Ads, SEO and digital marketing for small businesses in Kerala.",
      inLanguage: "en-IN",
      author: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Joyas Jose",
        url: `${SITE_URL}/`,
      },
      blogPost: BLOG_POSTS.map((post) => ({
        "@type": "BlogPosting",
        "@id": `${SITE_URL}${post.path}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        url: `${SITE_URL}${post.path}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/blog#breadcrumb`,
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
          name: "Blog",
          item: `${SITE_URL}/blog`,
        },
      ],
    },
  ],
};

export default function BlogPage() {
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
        <section className="relative overflow-hidden px-6 pb-16 pt-32 sm:pt-36 lg:px-10 lg:pt-40">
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
                  Blog
                </li>
              </ol>
            </nav>

            <p className="mt-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-muted">
              <span className="text-lime">Blog</span>
              <span className="h-px w-8 bg-white/15" />
              Marketing notes
            </p>

            <h1 className="mt-5 text-balance text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-bone">
              Practical{" "}
              <span className="font-serif font-normal italic text-lime">
                marketing notes
              </span>{" "}
              for Kerala businesses
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Short, honest guides on Meta Ads, SEO and getting found online —
              written for small businesses in Idukki and across Kerala.
            </p>
          </div>
        </section>

        <section className="border-t border-white/10 px-6 py-16 lg:px-10 lg:py-20">
          <div className="mx-auto grid max-w-4xl gap-4">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="group rounded-2xl border border-white/10 bg-panel/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-lime/40 hover:bg-panel sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span className="rounded-full border border-lime/30 px-2.5 py-0.5 text-lime">
                    {post.tag}
                  </span>
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                  <span aria-hidden>·</span>
                  <span>{post.readingTime}</span>
                </div>
                <h2 className="mt-4 text-xl font-semibold tracking-tight text-bone transition-colors group-hover:text-lime sm:text-2xl">
                  <a href={post.path}>{post.title}</a>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {post.description}
                </p>
                <a
                  href={post.path}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-lime underline-offset-4 transition hover:underline"
                >
                  Read the guide
                  <span aria-hidden>→</span>
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
