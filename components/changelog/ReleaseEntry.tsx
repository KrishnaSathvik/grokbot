import { formatDate, PLATFORM_LABELS, type Release } from "@/lib/content/generated";

/** One release note, with its sections collapsed after the first few releases. */
export function ReleaseEntry({ release, open = false, headingLevel = 3 }: { release: Release; open?: boolean; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const text = [release.title, release.version, PLATFORM_LABELS[release.platform], ...release.sections.flatMap((s) => s.items)].join(" ").toLowerCase();
  const total = release.sections.reduce((n, s) => n + s.items.length, 0);
  return (
    <article id={release.id} data-filter-item data-filter-text={text} data-filter-tag={release.platform} className="scroll-mt-32 border-t border-rule py-6">
      <p className="eyebrow text-muted">
        {PLATFORM_LABELS[release.platform]} {release.version} · <time dateTime={release.date}>{formatDate(release.date, { day: "numeric", month: "long", year: "numeric" })}</time>
      </p>
      <H className="mt-1.5 text-[clamp(1.25rem,2vw,1.5rem)] leading-tight">{release.title}</H>
      <details open={open} className="mt-3 font-display">
        <summary className="cursor-pointer text-[14.5px] font-semibold">
          {release.sections.map((s) => `${s.items.length} ${s.heading.toLowerCase()}`).join(" · ") || `${total} changes`}
        </summary>
        <div className="mt-3 space-y-4">
          {release.sections.map((s) => (
            <div key={s.heading}>
              <p className="text-[14px] font-extrabold">{s.heading}</p>
              <ul className="mt-1.5 list-disc space-y-1.5 pl-5 text-[15.5px] leading-[1.5] text-muted">
                {s.items.map((it, i) => (
                  <li key={i}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
          <p className="text-[14px]">
            <a href={release.url} target="_blank" rel="noopener">
              Official release notes <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </details>
    </article>
  );
}
