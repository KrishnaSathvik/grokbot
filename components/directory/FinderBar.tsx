"use client";

import { useId } from "react";

export interface FinderOption {
  value: string;
  label: string;
  count: number;
}

/**
 * Search box, filter chips (a select on small screens) and a live result
 * count. Controlled: each explorer owns its own state and filtering.
 */
export function FinderBar({
  query,
  onQuery,
  placeholder,
  options,
  active,
  onActive,
  filterLabel,
  resultText,
  secondary,
}: {
  query: string;
  onQuery: (q: string) => void;
  placeholder: string;
  options?: FinderOption[];
  active?: string;
  onActive?: (v: string) => void;
  filterLabel?: string;
  resultText: string;
  secondary?: React.ReactNode;
}) {
  const id = useId();
  return (
    <div data-anchor className="jobs-finder">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-[560px]">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 text-muted">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <input
            id={id}
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            aria-label={placeholder.replace(/…$/, "")}
            className="min-h-12 w-full rounded-sm border border-rule bg-wash py-2 pl-11 pr-4 font-display text-[16px] text-ink placeholder:text-subtle focus:border-ink"
          />
        </div>
        <p className="shrink-0 font-display text-[14px] text-muted" aria-live="polite">
          {resultText}
        </p>
      </div>
      {options && onActive ? (
        <>
          <div className="mt-3 sm:hidden">
            <label htmlFor={`${id}-filter`} className="mb-1.5 block font-display text-[13px] font-semibold">
              {filterLabel ?? "Filter"}
            </label>
            <select
              id={`${id}-filter`}
              value={active}
              onChange={(e) => onActive(e.target.value)}
              className="min-h-12 w-full rounded-sm border border-rule bg-paper px-3 font-display text-[16px] text-ink"
            >
              {options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label} ({o.count})
                </option>
              ))}
            </select>
          </div>
          <div role="group" aria-label={filterLabel ?? "Filter"} className="mt-3 hidden flex-wrap gap-1.5 sm:flex">
            {options.map((o) => (
              <button key={o.value} type="button" aria-pressed={active === o.value} onClick={() => onActive(o.value)} className="job-filter">
                {o.label}
                <span className={active === o.value ? "opacity-70" : "text-muted"}>{o.count}</span>
              </button>
            ))}
          </div>
        </>
      ) : null}
      {secondary}
    </div>
  );
}

export function EmptyResult({ what, onClear }: { what: string; onClear: () => void }) {
  return (
    <div className="mt-8 border-t border-rule pt-6">
      <p className="font-display text-muted">No {what} match that search.</p>
      <button type="button" className="pill mt-4" onClick={onClear}>
        Clear search
      </button>
    </div>
  );
}

/** Lowercased haystack match for every whitespace-separated word of the query. */
export function matches(haystack: string, q: string): boolean {
  if (!q) return true;
  const h = haystack.toLowerCase();
  return q.split(/\s+/).every((w) => h.includes(w));
}
