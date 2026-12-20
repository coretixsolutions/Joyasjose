import type { ReactNode } from "react";
import { SOCIALS, type SocialPlatform } from "@/lib/portfolio";

const ICONS: Record<SocialPlatform, ReactNode> = {
  instagram: (
    <>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
    </>
  ),
  facebook: (
    <path
      fill="currentColor"
      d="M13.6 21.5v-7.9h2.65l.4-3.08H13.6V8.56c0-.89.25-1.5 1.53-1.5h1.63V4.31c-.28-.04-1.25-.12-2.38-.12-2.36 0-3.97 1.44-3.97 4.08v2.27H7.75v3.08h2.66v7.88h3.19z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M6.94 8.6H4.06v10.9h2.88V8.6zM5.5 4.2a1.67 1.67 0 1 0 0 3.34 1.67 1.67 0 0 0 0-3.34zM19.94 13.47c0-3.06-1.63-4.48-3.81-4.48-1.76 0-2.54.97-2.98 1.65V8.6h-2.97c.04.84 0 10.9 0 10.9h2.97v-6.1c0-.33.02-.66.12-.9.27-.66.87-1.34 1.89-1.34 1.33 0 1.87 1.01 1.87 2.5v5.84h2.91v-6.03z"
    />
  ),
  whatsapp: (
    <path
      fill="currentColor"
      d="M12.04 2.1a9.85 9.85 0 0 0-8.48 14.86L2.2 21.8l4.97-1.3a9.85 9.85 0 1 0 4.87-18.4zm0 1.8a8.05 8.05 0 1 1-4.1 14.98l-.3-.18-2.93.77.78-2.86-.19-.3A8.05 8.05 0 0 1 12.04 3.9zm-3.5 4.02c-.19 0-.49.07-.75.35-.26.28-.99.97-.99 2.36 0 1.4.99 2.74 1.13 2.93.14.19 1.9 3.02 4.72 4.1 2.34.9 2.82.72 3.33.67.51-.05 1.64-.67 1.87-1.32.23-.65.23-1.2.16-1.32-.07-.12-.26-.19-.55-.33-.28-.14-1.64-.81-1.9-.9-.25-.09-.44-.14-.62.14-.19.28-.71.9-.87 1.08-.16.19-.32.21-.6.07-.28-.14-1.17-.43-2.23-1.38-.82-.74-1.38-1.65-1.54-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.5.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.62-1.51-.86-2.06-.22-.54-.45-.47-.62-.48h-.48z"
    />
  ),
};

export default function SocialLinks({ size = "md" }: { size?: "sm" | "md" }) {
  const links = SOCIALS.filter((s) => s.href);
  if (links.length === 0) return null;

  const box = size === "sm" ? "h-9 w-9" : "h-10 w-10";
  const icon = size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]";

  return (
    <ul className="flex flex-wrap items-center gap-2">
      {links.map((s) => (
        <li key={s.platform}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.label}: ${s.handle} (opens in a new tab)`}
            title={`${s.label} · ${s.handle}`}
            className={`grid place-items-center rounded-full border border-white/10 bg-white/[0.03] text-bone/75 transition duration-300 hover:-translate-y-0.5 hover:border-lime/50 hover:text-lime ${box}`}
          >
            <svg viewBox="0 0 24 24" aria-hidden className={icon} fill="none">
              {ICONS[s.platform]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
