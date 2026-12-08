/**
 * Sync the official plugin and connector marketplace into data/generated/plugins.json.
 *
 *   node scripts/sync-plugins.ts
 *
 * One list page embeds every listing. Connectors (`/marketplace/connector/…`)
 * are first-party app integrations; plugins (`/marketplace/plugins/…`) bundle
 * skills, MCP servers and hooks from third parties and are shared with Grok Build.
 */
import type { MarketplacePlugin } from "../lib/content/generated-types.ts";
import { validatePlugins } from "../lib/validation/generated.ts";
import { report, writeDataset } from "./lib/dataset.ts";
import { findJsonObjects, isRecord, rscPayload } from "./lib/html.ts";
import { fetchText, isMain } from "./lib/http.ts";

const ORIGIN = "https://grok.com";
const LIST_URL = `${ORIGIN}/marketplace/plugins`;

interface RawPlugin {
  id: string;
  name: string;
  description?: string;
  href: string;
  publisher?: string;
  categories?: string[];
  featured?: boolean;
  createdAt?: number;
}

function isPlugin(o: unknown): o is RawPlugin {
  return isRecord(o) && typeof o.id === "string" && typeof o.name === "string" && typeof o.href === "string" && o.href.startsWith("/marketplace/");
}

export function pluginSlug(href: string): { slug: string; kind: MarketplacePlugin["kind"] } | null {
  // Official paths can contain dots ("incident.io"); slugs here are [a-z0-9-] only.
  const clean = (x: string) => x.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const connector = href.match(/^\/marketplace\/connector\/([^/]+)\/?$/);
  if (connector) return { slug: clean(connector[1]), kind: "connector" };
  const plugin = href.match(/^\/marketplace\/plugins\/([^/]+)\/([^/]+)\/?$/);
  if (!plugin) return null;
  const [owner, name] = [clean(plugin[1]), clean(plugin[2])];
  return { slug: owner === name ? owner : `${owner}-${name}`, kind: "plugin" };
}

async function main() {
  const html = await fetchText(LIST_URL);
  const byId = new Map<string, RawPlugin>();
  for (const p of findJsonObjects(rscPayload(html), '{"id":"', isPlugin)) byId.set(p.id, p);

  const items: MarketplacePlugin[] = [];
  const slugs = new Set<string>();
  for (const p of byId.values()) {
    const parsed = pluginSlug(p.href);
    if (!parsed) continue;
    let slug = parsed.slug;
    // Connectors and plugins live in different paths; keep slugs unique across both.
    if (slugs.has(slug)) slug = `${slug}-${parsed.kind}`;
    slugs.add(slug);
    items.push({
      slug,
      name: p.name.trim(),
      publisher: (p.publisher ?? "").trim(),
      description: (p.description ?? "").replace(/\s+/g, " ").trim(),
      categories: p.categories ?? [],
      kind: parsed.kind,
      url: `${ORIGIN}${p.href}`,
      featured: Boolean(p.featured),
      createdAt: typeof p.createdAt === "number" ? new Date(p.createdAt).toISOString().slice(0, 10) : null,
    });
  }
  items.sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }) || a.slug.localeCompare(b.slug));
  report(
    "plugins",
    writeDataset({
      id: "plugins",
      source: { label: "Grok plugin marketplace", url: LIST_URL },
      items,
      validate: validatePlugins,
      minCount: 50,
    }),
  );
}

if (isMain(import.meta.url)) await main();
