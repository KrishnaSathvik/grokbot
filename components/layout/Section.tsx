import type { ReactNode } from "react";

type Tone = "paper" | "wash" | "dark";

const toneClass: Record<Tone, string> = {
  paper: "bg-paper text-ink border-t border-rule",
  wash: "bg-wash text-ink border-t border-rule",
  dark: "dark-band bg-inv-bg text-inv-fg border-t border-ink",
};

export function Section({
  id,
  tone = "paper",
  children,
  className = "",
  labelledBy,
  filterGroup,
}: {
  id: string;
  tone?: Tone;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
  /** Mark as a DomFilter group, hidden when none of its items match. */
  filterGroup?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy ?? `${id}-title`}
      data-filter-group={filterGroup ? "" : undefined}
      className={`section-pad ${toneClass[tone]} ${className}`}
    >
      {children}
    </section>
  );
}
