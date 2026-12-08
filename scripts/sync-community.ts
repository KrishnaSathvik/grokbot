/**
 * Snapshot community directories into data/generated/community.json.
 *
 *   node scripts/sync-community.ts
 *
 * Only metadata is imported (counts, collection names and links), with
 * attribution. grokbot.dev publishes its editorial content under CC BY 4.0;
 * individual prompts may carry other rights, so none are copied here.
 * A source that hasn't regenerated in 30 days is flagged stale.
 */
import type { CommunityCollection, CommunitySnapshot } from "../lib/content/generated-types.ts";
import { validateCommunity } from "../lib/validation/generated.ts";
import { report, writeDataset } from "./lib/dataset.ts";
import { fetchJson, isMain } from "./lib/http.ts";

const BASE = "https://grokbot.dev";
const STALE_DAYS = 30;

interface Index {
  generated_at: string;
  counts?: Record<string, number>;
}
interface CollectionsFeed {
  items: Array<{ slug: string; name: string; tagline?: string; url: string; updated_at?: string }>;
}

async function main(now = new Date()) {
  const index = await fetchJson<Index>(`${BASE}/api/v1/index.json`);
  const feed = await fetchJson<CollectionsFeed>(`${BASE}/api/v1/collections.json`);
  const generated = new Date(index.generated_at);
  const collections: CommunityCollection[] = feed.items
    .filter((c) => c.url.startsWith(`${BASE}/`))
    .map((c) => ({ slug: c.slug, name: c.name.trim(), tagline: (c.tagline ?? "").trim(), url: c.url, updatedAt: c.updated_at?.slice(0, 10) ?? null }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const snapshot: CommunitySnapshot = {
    name: "grokbot.dev",
    url: `${BASE}/`,
    repoUrl: "https://github.com/ZeroPointRepo/GrokBotDev",
    license: "Code MIT; editorial content CC BY 4.0 (per the repository)",
    sourceGeneratedAt: generated.toISOString().slice(0, 10),
    stale: now.getTime() - generated.getTime() > STALE_DAYS * 86_400_000,
    counts: index.counts ?? {},
    collections,
  };
  if (snapshot.stale) console.warn(`  ! grokbot.dev last generated its data on ${snapshot.sourceGeneratedAt}; flagged stale`);
  report(
    "community",
    writeDataset({
      id: "community",
      source: { label: "grokbot.dev public API", url: `${BASE}/api/v1/index.json`, license: "CC BY 4.0" },
      items: [snapshot],
      validate: validateCommunity,
    }),
  );
}

if (isMain(import.meta.url)) await main();
