/**
 * Validate every generated dataset (shape, records, cross-references).
 *
 *   npm run validate:content
 *
 * Hand-written content (features, recipes, glossary, blog, links between
 * pages) is validated by the unit tests, which can resolve the site's imports.
 */
import type { MarketplaceBot, MarketplacePlugin } from "../lib/content/generated-types.ts";
import {
  validateBots,
  validateCommunity,
  validateDatasetShape,
  validateNews,
  validatePlugins,
  validateReleases,
} from "../lib/validation/generated.ts";
import { hashItems, readDataset } from "./lib/dataset.ts";

const CHECKS: Record<string, (items: never[]) => string[]> = {
  bots: validateBots,
  plugins: validatePlugins,
  releases: validateReleases,
  news: validateNews,
  community: validateCommunity,
};

const problems: string[] = [];
for (const [id, check] of Object.entries(CHECKS)) {
  const ds = readDataset<never>(id);
  if (!ds) {
    problems.push(`${id}: missing data/generated/${id}.json`);
    continue;
  }
  problems.push(...validateDatasetShape(ds), ...check(ds.items));
  if (hashItems(ds.items) !== ds.hash) problems.push(`${id}: hash does not match items (edited by hand?)`);
  console.log(`  ${id}: ${ds.count} records, updated ${ds.updatedAt.slice(0, 10)}`);
}

// Apps a Bot links to should exist in the plugin catalogue.
const bots = readDataset<MarketplaceBot>("bots")?.items ?? [];
const plugins = new Set((readDataset<MarketplacePlugin>("plugins")?.items ?? []).map((p) => `${p.kind}:${p.slug}`));
let missing = 0;
for (const b of bots) for (const a of b.apps) if (a.ref && !plugins.has(`${a.ref.kind}:${a.ref.slug}`)) missing++;
if (missing) console.warn(`  note: ${missing} app links point at listings not in the plugin catalogue (rendered without a local page)`);

if (problems.length) {
  console.error(`✗ ${problems.length} problem(s):`);
  for (const p of problems.slice(0, 50)) console.error(`    - ${p}`);
  process.exitCode = 1;
} else {
  console.log("✓ generated content is valid");
}
