import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/site/Footer";
import Nav from "@/components/site/Nav";
import { BLOG_POSTS, getBlogPost } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: post.path },
    openGraph: {
      type: "article",
      locale: "en_IN",
      url: post.path,
      title: post.title,
      description: post.description,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}${post.path}`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        inLanguage: "en-IN",
        mainEntityOfPage: url,
        url,
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: "Joyas Jose",
          url: `${SITE_URL}/`,
          jobTitle: "Digital Marketer & Meta Ads Specialist",
        },
        publisher: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: "Joyas Jose",
          url: `${SITE_URL}/`,
        },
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
            name: "Blog",
            item: `${SITE_URL}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: url,
          },
        ],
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
        <article className="px-6 pb-20 pt-32 sm:pt-36 lg:px-10 lg:pb-24 lg:pt-40">
          <div className="relative mx-auto max-w-3xl">
            <nav aria-label="Breadcrumb" className="text-xs text-muted">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <a href="/" className="transition hover:text-lime">
                    Home
                  </a>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <a href="/blog" className="transition hover:text-lime">
                    Blog
                  </a>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-bone/80">
                  {post.tag}
                </li>
              </ol>
            </nav>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-muted">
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

            <h1 className="mt-5 text-balance text-[clamp(2rem,4.4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-bone">
              {post.title}
            </h1>

            <p className="mt-6 text-base leading-relaxed text-bone/85 sm:text-lg">
              {post.intro}
            </p>

            <p className="mt-6 text-sm text-muted">
              By{" "}
              <a
                href="/"
                className="font-medium text-bone/90 underline-offset-4 transition hover:text-lime hover:underline"
              >
                Joyas Jose
              </a>
              , Digital Marketer &amp; Meta Ads Specialist in Idukki, Kerala
            </p>

            <div className="mt-10 space-y-10 border-t border-white/10 pt-10">
              {post.sections.map((section, i) => (
                <section key={section.heading ?? i}>
                  {section.heading ? (
                    <h2 className="text-xl font-semibold tracking-tight text-bone sm:text-2xl">
                      {section.heading}
                    </h2>
                  ) : null}
                  {section.paragraphs?.map((p) => (
                    <p
                      key={p}
                      className="mt-4 leading-relaxed text-muted sm:text-[17px]"
                    >
                      {p}
                    </p>
                  ))}
                  {section.bullets ? (
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-lime">
                      {section.bullets.map((b) => (
                        <li key={b} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>

            <div className="mt-14 rounded-3xl border border-lime/30 bg-panel/70 p-7 sm:p-9">
              <p className="text-xs uppercase tracking-[0.22em] text-lime">
                Need help with this?
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-bone">
                Tell me about your business.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                I help businesses in Idukki and across Kerala with Meta Ads, SEO
                and social media. A short talk is enough to see if I can help.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href="/#contact"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-lime px-7 text-sm font-semibold text-ink transition hover:bg-[#d6ff85]"
                >
                  Contact me
                </a>
                <a
                  href="/services/meta-ads"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 px-7 text-sm font-medium text-bone transition hover:border-lime/50 hover:text-lime"
                >
                  Meta Ads service
                </a>
                <a
                  href="/services/seo"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 px-7 text-sm font-medium text-bone transition hover:border-lime/50 hover:text-lime"
                >
                  SEO service
                </a>
              </div>
            </div>

            <p className="mt-10 text-sm text-muted">
              <a
                href="/blog"
                className="font-medium text-lime underline-offset-4 transition hover:underline"
              >
                ← All guides
              </a>
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
