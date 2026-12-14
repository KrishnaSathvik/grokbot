"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import type { SearchEntry, SearchKind } from "@/lib/search/index";

const KIND_ORDER: SearchKind[] = ["Page", "Feature", "Section", "Bot", "Connector", "Recipe", "Term", "Post", "Job", "Project", "Plugin"];
const KIND_WEIGHT = Object.fromEntries(KIND_ORDER.map((k, i) => [k, KIND_ORDER.length - i])) as Record<SearchKind, number>;

function score(e: SearchEntry, words: string[]): number {
  const t = e.t.toLowerCase();
  const d = e.d.toLowerCase();
  const x = (e.x ?? "").toLowerCase();
  let s = 0;
  for (const w of words) {
    if (t === w) s += 40;
    else if (t.startsWith(w)) s += 24;
    else if (t.includes(w)) s += 16;
    else if (d.includes(w)) s += 6;
    else if (x.includes(w)) s += 2;
    else return 0;
  }
  return s + KIND_WEIGHT[e.k] * 0.5;
}

/** Client-side search over /search-index.json. The query lives in the URL (?q=) so results can be shared. */
export function SiteSearch() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [error, setError] = useState(false);
  const [kind, setKind] = useState<SearchKind | "All">("All");
  const q = useDeferredValue(query.trim().toLowerCase());

  useEffect(() => {
    let alive = true;
    fetch("/search-index.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: SearchEntry[]) => alive && setIndex(data))
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, []);

  // Keep ?q= in step with the box, and drop it when the box is cleared. The native history API keeps
  // useSearchParams in sync without a round trip.
  useEffect(() => {
    const t = window.setTimeout(() => {
      const url = q ? `/search?q=${encodeURIComponent(q)}` : "/search";
      if (`${window.location.pathname}${window.location.search}` !== url) window.history.replaceState(null, "", url);
    }, 300);
    return () => window.clearTimeout(t);
  }, [q]);

  const results = useMemo(() => {
    if (!index || !q) return [];
    const words = q.split(/\s+/).filter(Boolean);
    return index
      .map((e) => ({ e, s: score(e, words) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s);
  }, [index, q]);

  const counts = useMemo(() => {
    const c = new Map<SearchKind, number>();
    for (const r of results) c.set(r.e.k, (c.get(r.e.k) ?? 0) + 1);
    return c;
  }, [results]);
  const shown = (kind === "All" ? results : results.filter((r) => r.e.k === kind)).slice(0, 80);

  return (
    <div>
      <div className="relative w-full max-w-[640px]">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="pointer-events-none absolute left-4 top-4 h-6 w-6 text-muted">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </svg>
        <input
          type="search"
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setKind("All");
          }}
          placeholder="Search Bots, features, recipes, terms…"
          aria-label="Search the guide"
          autoComplete="off"
          className="min-h-14 w-full rounded-sm border border-ink bg-paper py-2 pl-13 pr-4 font-display text-[18px] text-ink placeholder:text-subtle"
        />
      </div>
      <p className="mt-3 font-display text-[14px] text-muted" aria-live="polite">
        {error
          ? "The search index didn’t load. Try reloading the page."
          : !index
            ? "Loading the index…"
            : q
              ? `${results.length} ${results.length === 1 ? "result" : "results"}`
              : `${index.length} pages, Bots, recipes and terms to search.`}
      </p>
      {results.length > 0 ? (
        <div role="group" aria-label="Filter results" className="mt-4 flex flex-wrap gap-1.5">
          {(["All", ...KIND_ORDER.filter((k) => counts.has(k))] as const).map((k) => (
            <button key={k} type="button" className="job-filter" aria-pressed={kind === k} onClick={() => setKind(k)}>
              {k}
              <span className={kind === k ? "opacity-70" : "text-muted"}>{k === "All" ? results.length : counts.get(k)}</span>
            </button>
          ))}
        </div>
      ) : null}
      <ol className="mt-6 max-w-[760px] list-none p-0">
        {shown.map(({ e }) => {
          const external = e.h.startsWith("http");
          return (
            <li key={`${e.k}-${e.h}-${e.t}`} className="border-t border-rule py-4">
              <p className="eyebrow text-muted">{e.k}{external ? " · official listing" : ""}</p>
              <p className="mt-1 font-display text-[18px] font-semibold leading-snug">
                {external ? (
                  <a href={e.h} target="_blank" rel="noopener">{e.t} <span aria-hidden="true">↗</span></a>
                ) : (
                  <Link href={e.h}>{e.t}</Link>
                )}
              </p>
              <p className="mt-1 text-[15.5px] leading-[1.5] text-muted">{e.d}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
