import SocialLinks from "./SocialLinks";

const PAGE_LINKS = [
  { href: "/services/meta-ads", label: "Meta Ads" },
  { href: "/services/seo", label: "SEO" },
  { href: "/blog", label: "Blog" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-6 py-8 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 text-sm text-muted sm:flex-row sm:items-center">
        <div>
          <p>© {new Date().getFullYear()} Joyas Jose. All rights reserved.</p>
          <p className="mt-1 text-xs text-muted/80">
            Designed and built by{" "}
            <span className="text-bone/80">Coretix Solutions</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <nav aria-label="Pages" className="flex items-center gap-5 text-xs">
            {PAGE_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-bone/80 transition hover:text-lime"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <SocialLinks size="sm" />
          <a href="#top" className="text-bone/80 transition hover:text-lime">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
