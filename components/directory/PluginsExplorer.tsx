"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { EmptyResult, FinderBar, matches } from "./FinderBar";

export interface PluginCardData {
  slug: string;
  name: string;
  publisher: string;
  description: string;
  categories: string[];
  kind: "connector" | "plugin";
  url: string;
  usedBy: number;
}

const ALL = "all";
const PAGE = 60;

export function PluginsExplorer({ plugins, categories }: { plugins: PluginCardData[]; categories: { id: string; label: string }[] }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(ALL);
  const [kind, setKind] = useState<"all" | "connector" | "plugin">("all");
  const [shown, setShown] = useState(PAGE);
  const q = useDeferredValue(query.trim().toLowerCase());

  // Category counts follow the Connectors / Plugins choice.
  const options = useMemo(() => {
    const ofKind = plugins.filter((p) => kind === "all" || p.kind === kind);
    return [
      { value: ALL, label: "All", count: ofKind.length },
      ...categories.map((c) => ({ value: c.id, label: c.label, count: ofKind.filter((p) => p.categories.includes(c.id)).length })),
    ];
  }, [plugins, categories, kind]);

  const list = useMemo(
    () =>
      plugins.filter(
        (p) =>
          (active === ALL || p.categories.includes(active)) &&
          (kind === "all" || p.kind === kind) &&
          matches(`${p.name} ${p.publisher} ${p.description}`, q),
      ),
    [plugins, active, kind, q],
  );

  const reset = (fn: () => void) => {
    fn();
    setShown(PAGE);
  };

  return (
    <div>
      <FinderBar
        query={query}
        onQuery={(v) => reset(() => setQuery(v))}
        placeholder="Search plugins and connectors…"
        options={options}
        active={active}
        onActive={(v) => reset(() => setActive(v))}
        filterLabel="Category"
        resultText={`${list.length} ${list.length === 1 ? "result" : "results"}`}
        secondary={
          <div role="group" aria-label="Type" className="mt-3 flex flex-wrap gap-1.5">
            {(["all", "connector", "plugin"] as const).map((k) => (
              <button key={k} type="button" className="job-filter" aria-pressed={kind === k} onClick={() => reset(() => setKind(k))}>
                {k === "all" ? "Connectors and plugins" : k === "connector" ? "Connectors" : "Plugins"}
              </button>
            ))}
          </div>
        }
      />
      {list.length === 0 ? (
        <EmptyResult what="plugins" onClear={() => reset(() => { setQuery(""); setActive(ALL); setKind("all"); })} />
      ) : (
        <>
          <ul className="mt-8 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
            {list.slice(0, shown).map((p) => (
              <li key={p.slug} className="job-card arrow-link relative flex flex-col border border-rule p-5 font-display">
                <p className="eyebrow text-[11px] text-muted">
                  {p.kind === "connector" ? "Connector" : "Plugin"} · {p.publisher}
                </p>
                <h3 className="mt-2 text-[18px] leading-tight">
                  {p.kind === "connector" ? (
                    <Link href={`/plugins/${p.slug}`} className="no-underline after:absolute after:inset-0 after:content-['']">
                      {p.name}
                    </Link>
                  ) : (
                    <a href={p.url} target="_blank" rel="noopener" className="no-underline after:absolute after:inset-0 after:content-['']">
                      {p.name}
                      <span className="visually-hidden"> (official listing, opens in a new tab)</span>
                    </a>
                  )}
                </h3>
                <p className="mt-2 flex-1 text-[15px] leading-[1.5] text-muted">{p.description}</p>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-rule pt-3 text-[13px] text-muted">
                  <p>{p.usedBy > 0 ? `Used by ${p.usedBy} Marketplace ${p.usedBy === 1 ? "Bot" : "Bots"}` : p.kind === "connector" ? "Explained here" : "Official listing"}</p>
                  <span aria-hidden="true" className="arrow inline-block font-semibold text-ink">{p.kind === "connector" ? "→" : "↗"}</span>
                </div>
              </li>
            ))}
          </ul>
          {list.length > shown ? (
            <div className="mt-8 text-center">
              <button type="button" className="pill" onClick={() => setShown((n) => n + PAGE * 2)}>
                Show more ({list.length - shown} left)
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
