/** Explains the two tags on every card. Static. */
export function JobsLegend() {
  return (
    <dl className="mt-14 grid max-w-[960px] grid-cols-1 gap-x-10 gap-y-5 border-t border-rule pt-6 font-display text-[15px] leading-[1.5] text-muted md:grid-cols-2">
      <div>
        <dt className="eyebrow text-ink">How often</dt>
        <dd className="mt-1.5">
          <strong className="font-semibold text-ink">One-off</strong> when you ask for it,{" "}
          <strong className="font-semibold text-ink">Recurring</strong> on a schedule, or{" "}
          <strong className="font-semibold text-ink">Ongoing watch</strong>: it only speaks up when something changes.
        </dd>
      </div>
      <div>
        <dt className="eyebrow text-ink">How closely to watch</dt>
        <dd className="mt-1.5">
          <strong className="font-semibold text-ink">Runs alone</strong>: skim the summary.{" "}
          <strong className="font-semibold text-ink">You check it</strong>: read it before it goes out.{" "}
          <strong className="font-semibold text-ink">Needs your yes</strong>: nothing happens until you approve.
        </dd>
      </div>
    </dl>
  );
}
