import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";

export default function SectionIntro({
  index,
  label,
  title,
  lead,
  className,
}: {
  index: string;
  label: string;
  title: ReactNode;
  lead?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <Reveal>
        <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-muted">
          <span className="text-lime">{index}</span>
          <span className="h-px w-8 bg-white/15" />
          {label}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-5 max-w-2xl text-balance text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl lg:text-[2.9rem]">
          {title}
        </h2>
      </Reveal>
      {lead ? (
        <Reveal delay={0.14}>
          <p className="mt-5 max-w-xl leading-relaxed text-muted">{lead}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
