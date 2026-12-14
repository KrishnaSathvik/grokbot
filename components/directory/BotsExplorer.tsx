"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { BotAvatar } from "./BotAvatar";
import { EmptyResult, FinderBar, matches } from "./FinderBar";

export interface BotCardData {
  slug: string;
  name: string;
  creator: string;
  summary: string;
  categories: string[];
  avatar: { shape: string; color: string };
  fromGrokBotTeam: boolean;
  apps: string[];
  routines: number;
  oversight: string;
}

const ALL = "All";

export function BotsExplorer({ bots, categories }: { bots: BotCardData[]; categories: string[] }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(ALL);
  const [teamOnly, setTeamOnly] = useState(false);
  const q = useDeferredValue(query.trim().toLowerCase());

  const options = useMemo(
    () => [ALL, ...categories].map((c) => ({ value: c, label: c, count: c === ALL ? bots.length : bots.filter((b) => b.categories.includes(c)).length })),
    [bots, categories],
  );

  const list = useMemo(
    () =>
      bots.filter(
        (b) =>
          (active === ALL || b.categories.includes(active)) &&
          (!teamOnly || b.fromGrokBotTeam) &&
          matches(`${b.name} ${b.creator} ${b.summary} ${b.categories.join(" ")} ${b.apps.join(" ")}`, q),
      ),
    [bots, active, teamOnly, q],
  );

  return (
    <div>
      <FinderBar
        query={query}
        onQuery={setQuery}
        placeholder="Search Bots, apps or creators…"
        options={options}
        active={active}
        onActive={setActive}
        filterLabel="Category"
        resultText={`${list.length} ${list.length === 1 ? "Bot" : "Bots"}`}
        secondary={
          <label className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2 font-display text-[14px] font-semibold">
            <input type="checkbox" checked={teamOnly} onChange={(e) => setTeamOnly(e.target.checked)} className="h-4 w-4 accent-black" />
            Only “From Grok Bot Team”
          </label>
        }
      />
      {list.length === 0 ? (
        <EmptyResult what="Bots" onClear={() => { setQuery(""); setActive(ALL); setTeamOnly(false); }} />
      ) : (
        <ul className="mt-8 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
          {list.map((b) => (
            <li key={b.slug} className="job-card arrow-link relative flex flex-col border border-rule p-5 font-display">
              <div className="flex items-start gap-3.5">
                <BotAvatar shape={b.avatar.shape} color={b.avatar.color} size={48} />
                <div className="min-w-0">
                  <h3 className="text-[19px] leading-tight">
                    <Link href={`/bots/${b.slug}`} className="no-underline after:absolute after:inset-0 after:content-['']">
                      {b.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-[13px] text-muted">
                    {[...b.categories, b.creator, b.fromGrokBotTeam ? "Grok Bot Team" : ""].filter(Boolean).join(" · ")}
                  </p>
                </div>
              </div>
              <p className="mt-3 flex-1 text-[15.5px] leading-[1.5] text-muted">{b.summary}</p>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-rule pt-3 text-[13px] text-muted">
                <p>
                  {b.apps.length > 0 ? `${b.apps.length} ${b.apps.length === 1 ? "app" : "apps"}` : "No apps"}
                  {b.routines > 0 ? ` · ${b.routines} ${b.routines === 1 ? "routine" : "routines"}` : ""} · {b.oversight}
                </p>
                <span aria-hidden="true" className="arrow inline-block font-semibold text-ink">→</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
