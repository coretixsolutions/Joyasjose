import SocialLinks from "./SocialLinks";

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
        <div className="flex items-center gap-6">
          <SocialLinks size="sm" />
          <span className="hidden text-xs uppercase tracking-[0.2em] lg:inline">
            Digital Marketer · Meta Ads Specialist
          </span>
          <a href="#top" className="text-bone/80 transition hover:text-lime">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
