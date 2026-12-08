/**
 * Validation for imported datasets. Returns a list of problems rather than
 * throwing, so the sync can refuse a bad import and keep the last known good
 * file, and the unit tests can assert the committed data is clean.
 */
import type {
  CommunitySnapshot,
  Dataset,
  MarketplaceBot,
  MarketplacePlugin,
  NewsPost,
  Release,
} from "../content/generated-types.ts";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}/;

function httpsOn(url: string, hosts: string[]): boolean {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && hosts.some((h) => u.hostname === h || u.hostname.endsWith(`.${h}`));
  } catch {
    return false;
  }
}

function unique(problems: string[], label: string, values: string[]) {
  const seen = new Set<string>();
  for (const v of values) {
    if (seen.has(v)) problems.push(`${label}: duplicate "${v}"`);
    seen.add(v);
  }
}

export function validateDatasetShape(ds: Dataset<unknown>): string[] {
  const p: string[] = [];
  if (!ds.id) p.push("dataset: missing id");
  if (!ISO_DATE.test(ds.updatedAt)) p.push(`${ds.id}: bad updatedAt`);
  if (!ISO_DATE.test(ds.checkedAt)) p.push(`${ds.id}: bad checkedAt`);
  if (!Array.isArray(ds.items)) p.push(`${ds.id}: items not an array`);
  else if (ds.count !== ds.items.length) p.push(`${ds.id}: count ${ds.count} != items ${ds.items.length}`);
  if (!/^[0-9a-f]{64}$/.test(ds.hash)) p.push(`${ds.id}: bad hash`);
  return p;
}

export function validateBots(items: MarketplaceBot[]): string[] {
  const p: string[] = [];
  unique(p, "bots.slug", items.map((b) => b.slug));
  for (const b of items) {
    const at = `bot ${b.slug}`;
    if (!SLUG.test(b.slug)) p.push(`${at}: slug not URL-safe`);
    if (!b.name.trim()) p.push(`${at}: empty name`);
    if (!b.summary.trim()) p.push(`${at}: empty summary`);
    if (!httpsOn(b.url, ["grok.com"])) p.push(`${at}: listing url not on grok.com`);
    if (!httpsOn(b.addHref, ["x.ai", "grok.com"])) p.push(`${at}: add link not official`);
    if (!b.avatar.shape || !b.avatar.color) p.push(`${at}: missing avatar`);
    for (const r of b.routines) if (!r.name.trim()) p.push(`${at}: unnamed routine`);
    for (const a of b.apps) if (!a.name.trim()) p.push(`${at}: unnamed app`);
  }
  return p;
}

export function validatePlugins(items: MarketplacePlugin[]): string[] {
  const p: string[] = [];
  unique(p, "plugins.slug", items.map((x) => x.slug));
  for (const x of items) {
    const at = `plugin ${x.slug}`;
    if (!SLUG.test(x.slug)) p.push(`${at}: slug not URL-safe`);
    if (!x.name.trim()) p.push(`${at}: empty name`);
    if (!["connector", "plugin"].includes(x.kind)) p.push(`${at}: bad kind`);
    if (!httpsOn(x.url, ["grok.com"])) p.push(`${at}: url not on grok.com`);
  }
  return p;
}

export function validateReleases(items: Release[]): string[] {
  const p: string[] = [];
  unique(p, "releases.id", items.map((r) => r.id));
  for (const r of items) {
    const at = `release ${r.id}`;
    if (!/^\d+\.\d+\.\d+$/.test(r.version)) p.push(`${at}: bad version`);
    if (!ISO_DATE.test(r.date)) p.push(`${at}: bad date`);
    if (!["desktop", "iphone", "android"].includes(r.platform)) p.push(`${at}: bad platform`);
    if (!httpsOn(r.url, ["grok.com"])) p.push(`${at}: url not on grok.com`);
    if (r.sections.length === 0) p.push(`${at}: no notes`);
  }
  return p;
}

export function validateNews(items: NewsPost[]): string[] {
  const p: string[] = [];
  unique(p, "news.slug", items.map((n) => n.slug));
  for (const n of items) {
    if (!ISO_DATE.test(n.date)) p.push(`news ${n.slug}: bad date`);
    if (!httpsOn(n.url, ["grok.com"])) p.push(`news ${n.slug}: url not on grok.com`);
    if (!n.title.trim()) p.push(`news ${n.slug}: empty title`);
  }
  return p;
}

export function validateCommunity(items: CommunitySnapshot[]): string[] {
  const p: string[] = [];
  for (const c of items) {
    if (!httpsOn(c.url, ["grokbot.dev"])) p.push(`community ${c.name}: unexpected host`);
    if (!ISO_DATE.test(c.sourceGeneratedAt)) p.push(`community ${c.name}: bad sourceGeneratedAt`);
    for (const col of c.collections) if (!httpsOn(col.url, ["grokbot.dev"])) p.push(`community collection ${col.slug}: bad url`);
  }
  return p;
}
