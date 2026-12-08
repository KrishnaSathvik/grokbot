/**
 * Sync Grok Bot release notes (desktop, iPhone, Android) from the official
 * changelog RSS feed into data/generated/releases.json.
 *
 *   node scripts/sync-releases.ts
 *
 * The feed carries the most recent releases with full notes. Releases that
 * have dropped off the feed are kept from the previous dataset, so the history
 * only grows.
 */
import type { Release, ReleaseNoteSection, ReleasePlatform } from "../lib/content/generated-types.ts";
import { validateReleases } from "../lib/validation/generated.ts";
import { readDataset, report, writeDataset } from "./lib/dataset.ts";
import { decodeEntities, textOf } from "./lib/html.ts";
import { fetchText, isMain } from "./lib/http.ts";

const PAGE_URL = "https://grok.com/product/bot/changelog";
const FEED_URL = `${PAGE_URL}/rss.xml`;

function tag(xml: string, name: string): string {
  const m = xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
  if (!m) return "";
  return m[1].replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, "$1").trim();
}

/** "Pages updates, routine dialog, and saved logins (1.7.0)" → platform, version, title. */
export function parseTitle(raw: string): { platform: ReleasePlatform; version: string; title: string } | null {
  const m = decodeEntities(raw).match(/^(.*)\((?:(iPhone|iOS|Android)\s+)?(\d+\.\d+\.\d+)\)\s*$/);
  if (!m) return null;
  const label = (m[2] ?? "").toLowerCase();
  const platform: ReleasePlatform = label === "android" ? "android" : label === "iphone" || label === "ios" ? "iphone" : "desktop";
  return { platform, version: m[3], title: m[1].trim() };
}

/** Notes HTML (`<h3>New</h3><ul><li>…`) → sections of plain-text items. */
export function parseNotes(html: string): ReleaseNoteSection[] {
  const decoded = decodeEntities(html);
  const sections: ReleaseNoteSection[] = [];
  const parts = decoded.split(/<h3>/).slice(1);
  for (const part of parts) {
    const heading = textOf(part.split("</h3>")[0]);
    const items = [...part.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => textOf(m[1])).filter(Boolean);
    if (heading && items.length) sections.push({ heading, items });
  }
  if (sections.length === 0) {
    const items = [...decoded.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => textOf(m[1])).filter(Boolean);
    if (items.length) sections.push({ heading: "Notes", items });
  }
  return sections;
}

export function parseFeed(xml: string): Release[] {
  const out: Release[] = [];
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const item = m[1];
    const parsed = parseTitle(tag(item, "title"));
    if (!parsed) continue;
    const date = new Date(tag(item, "pubDate"));
    if (Number.isNaN(date.getTime())) continue;
    out.push({
      id: `${parsed.platform}-${parsed.version}`,
      platform: parsed.platform,
      version: parsed.version,
      title: parsed.title,
      date: date.toISOString().slice(0, 10),
      url: tag(item, "link") || PAGE_URL,
      sections: parseNotes(tag(item, "description")),
    });
  }
  return out;
}

function compareVersions(a: string, b: string): number {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pa[i] - pb[i];
  return 0;
}

async function main() {
  const fresh = parseFeed(await fetchText(FEED_URL));
  console.log(`  feed has ${fresh.length} releases`);
  const merged = new Map<string, Release>();
  for (const r of readDataset<Release>("releases")?.items ?? []) merged.set(r.id, r);
  for (const r of fresh) merged.set(r.id, r);
  // The feed links each release to an #anchor, but the changelog page only
  // renders its most recent entries. Keep an anchor only when the page has it,
  // so every stored link lands where it says.
  const page = await fetchText(PAGE_URL);
  for (const r of merged.values()) {
    const hash = new URL(r.url).hash.slice(1);
    if (hash && !page.includes(`id="${hash}"`)) r.url = PAGE_URL;
  }
  const items = [...merged.values()].sort(
    (a, b) => b.date.localeCompare(a.date) || a.platform.localeCompare(b.platform) || compareVersions(b.version, a.version),
  );
  report(
    "releases",
    writeDataset({
      id: "releases",
      source: { label: "Grok Bot release notes", url: PAGE_URL },
      items,
      validate: validateReleases,
      minCount: 10,
      minRatio: 1,
    }),
  );
}

if (isMain(import.meta.url)) await main();
