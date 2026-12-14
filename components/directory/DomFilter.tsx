"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { FinderBar, type FinderOption } from "./FinderBar";

/**
 * Filters server-rendered items without shipping their data twice. Each item
 * carries `data-filter-item`, `data-filter-text` (lowercase search text) and
 * `data-filter-tag` (space-separated tags). Items that don't match are hidden.
 */
export function DomFilter({
  children,
  placeholder,
  options,
  filterLabel,
  noun,
  total: initialTotal,
  contained,
}: {
  children: ReactNode;
  placeholder: string;
  options?: FinderOption[];
  filterLabel?: string;
  noun: [string, string];
  /** Item count to show before the first filter pass (without options there is no other source). */
  total?: number;
  /** Put the search bar and empty state in a page container, for full-width children such as Sections. */
  contained?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(options?.[0]?.value ?? "");
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const all = options?.[0]?.value;
    let n = 0;
    root.querySelectorAll<HTMLElement>("[data-filter-item]").forEach((el) => {
      const text = el.dataset.filterText ?? "";
      const tags = (el.dataset.filterTag ?? "").split(" ");
      const ok = (!active || active === all || tags.includes(active)) && words.every((w) => text.includes(w));
      el.hidden = !ok;
      if (ok) n++;
    });
    root.querySelectorAll<HTMLElement>("[data-filter-group]").forEach((g) => {
      g.hidden = !g.querySelector("[data-filter-item]:not([hidden])");
    });
    // Jump links (such as the glossary's letters) hide while their section is filtered out.
    document.querySelectorAll<HTMLAnchorElement>("a[data-filter-jump]").forEach((a) => {
      const target = document.getElementById(a.hash.slice(1));
      a.hidden = Boolean(target?.hidden);
    });
    setCount(n);
  }, [query, active, options]);

  const total = count ?? options?.[0]?.count ?? initialTotal ?? 0;
  const bar = (
    <FinderBar
      query={query}
      onQuery={setQuery}
      placeholder={placeholder}
      options={options}
      active={active}
      onActive={setActive}
      filterLabel={filterLabel}
      resultText={`${total} ${total === 1 ? noun[0] : noun[1]}`}
    />
  );
  const empty =
    count === 0 ? (
      <div className="mt-8 border-t border-rule pt-6">
        <p className="font-display text-muted">Nothing matches that search.</p>
        <button type="button" className="pill mt-4" onClick={() => { setQuery(""); setActive(options?.[0]?.value ?? ""); }}>
          Clear search
        </button>
      </div>
    ) : null;
  const wrap = (node: ReactNode, className?: string) => (contained ? <Container className={className}>{node}</Container> : node);
  return (
    <div>
      {wrap(bar, "pt-2")}
      <div ref={ref}>{children}</div>
      {empty ? wrap(empty, "pb-16") : null}
    </div>
  );
}
