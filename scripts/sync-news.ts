/**
 * Sync official Grok announcements into data/generated/news.json.
 *
 *   node scripts/sync-news.ts
 *
 * Keeps every product's posts (the site filters to Grok Bot and related
 * billing/platform news), with the official link for each.
 */
import type { NewsPost } from "../lib/content/generated-types.ts";
import { validateNews } from "../lib/validation/generated.ts";
import { readDataset, report, writeDataset } from "./lib/dataset.ts";
import { findJsonObjects, isRecord, rscPayload } from "./lib/html.ts";
import { fetchText, isMain } from "./lib/http.ts";

const ORIGIN = "https://grok.com";
const LIST_URL = `${ORIGIN}/news`;

interface RawPost {
  slug: string;
  title: string;
  description?: string;
  product?: string;
  publishDate: string;
}

function isPost(o: unknown): o is RawPost {
  return isRecord(o) && typeof o.slug === "string" && typeof o.title === "string" && typeof o.publishDate === "string";
}

async function main() {
  const html = await fetchText(LIST_URL);
  const merged = new Map<string, NewsPost>();
  for (const n of readDataset<NewsPost>("news")?.items ?? []) merged.set(n.slug, n);
  for (const p of findJsonObjects(rscPayload(html), '{"slug":"', isPost)) {
    merged.set(p.slug, {
      slug: p.slug,
      title: p.title.trim(),
      description: (p.description ?? "").trim(),
      product: (p.product ?? "grok").toLowerCase(),
      date: p.publishDate.slice(0, 10),
      url: `${ORIGIN}/news/${p.slug}`,
    });
  }
  const items = [...merged.values()].sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  report(
    "news",
    writeDataset({
      id: "news",
      source: { label: "Grok news", url: LIST_URL },
      items,
      validate: validateNews,
      minCount: 10,
      minRatio: 1,
    }),
  );
}

if (isMain(import.meta.url)) await main();
