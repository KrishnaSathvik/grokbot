/**
 * Sync the official Grok Bot Marketplace into data/generated/bots.json.
 *
 *   node scripts/sync-bots.ts
 *
 * The list page embeds every listing as JSON; each listing page adds what the
 * Bot already knows, its playbooks, the jobs it runs on its own and the apps
 * it uses. Listing text is stored as data and rendered as plain text.
 */
import type { BotApp, BotKnowledge, BotPlaybook, BotRoutine, MarketplaceBot } from "../lib/content/generated-types.ts";
import { validateBots } from "../lib/validation/generated.ts";
import { report, writeDataset } from "./lib/dataset.ts";
import { findJsonObjects, isRecord, rscPayload, sectionById, textOf } from "./lib/html.ts";
import { fetchText, isMain, mapLimit } from "./lib/http.ts";
import { pluginSlug } from "./sync-plugins.ts";

const ORIGIN = "https://grok.com";
const LIST_URL = `${ORIGIN}/marketplace`;
const TEAM_BADGE = "From Grok Bot Team";

interface RawListing {
  id: string;
  name: string;
  creatorName?: string;
  handle?: string | null;
  description?: string;
  summary?: string;
  categories?: string[];
  color?: string;
  shape?: string;
  addHref: string;
  updatedAt?: string;
}

function isListing(o: unknown): o is RawListing {
  return isRecord(o) && typeof o.id === "string" && typeof o.name === "string" && typeof o.addHref === "string";
}

/** Each `<li>`'s first primary and first secondary paragraph, plus any marketplace link in the primary one. */
export function listItems(section: string | null): Array<{ title: string; body: string; href: string | null }> {
  if (!section) return [];
  return section
    .split(/<li[\s>]/)
    .slice(1)
    .map((li) => {
      const title = li.match(/<p class="text-primary[^"]*">([\s\S]*?)<\/p>/)?.[1] ?? "";
      const body = li.match(/<p class="text-secondary[^"]*">([\s\S]*?)<\/p>/)?.[1] ?? "";
      const href = title.match(/href="(\/marketplace\/[^"]+)"/)?.[1] ?? null;
      return { title: textOf(title), body: textOf(body), href };
    })
    .filter((x) => x.title);
}

function appRef(href: string | null): BotApp["ref"] {
  const parsed = href ? pluginSlug(href) : null;
  return parsed ? { kind: parsed.kind, slug: parsed.slug } : undefined;
}

export function parseListingPage(html: string) {
  const knows: BotKnowledge[] = listItems(sectionById(html, "knows"))
    .filter((k) => k.title === "Job" || k.title === "Not my job")
    .map((k) => ({ label: k.title, text: k.body }));
  const playbooks: BotPlaybook[] = listItems(sectionById(html, "skills")).map((s) => ({ name: s.title, description: s.body }));
  const routines: BotRoutine[] = listItems(sectionById(html, "routines")).map((r) => {
    const disabledByDefault = /^Disabled by default\.\s*/i.test(r.body);
    return { name: r.title, description: r.body.replace(/^Disabled by default\.\s*/i, ""), disabledByDefault };
  });
  const apps: BotApp[] = listItems(sectionById(html, "integrations")).map((a) => {
    const optional = /^Optional\.\s*/i.test(a.body);
    const ref = appRef(a.href);
    return { name: a.title, description: a.body, optional, ...(ref ? { ref } : {}) };
  });
  return { knows, playbooks, routines, apps };
}

async function main() {
  const listHtml = await fetchText(LIST_URL);
  const seen = new Map<string, RawListing>();
  for (const l of findJsonObjects(rscPayload(listHtml), '{"id":"', isListing)) seen.set(l.id, l);
  const listings = [...seen.values()];
  console.log(`  found ${listings.length} listings`);

  const bots = await mapLimit(listings, 4, async (l): Promise<MarketplaceBot> => {
    const url = `${ORIGIN}/marketplace/bots/${l.id}`;
    let detail: ReturnType<typeof parseListingPage> = { knows: [], playbooks: [], routines: [], apps: [] };
    try {
      detail = parseListingPage(await fetchText(url));
    } catch (err) {
      console.warn(`  ! ${l.id}: detail page failed (${(err as Error).message}); keeping summary only`);
    }
    const categories = (l.categories ?? []).filter((c) => c !== TEAM_BADGE);
    return {
      slug: l.id,
      name: l.name.trim(),
      creator: (l.creatorName ?? "").trim(),
      handle: l.handle ?? null,
      summary: (l.summary || l.description || "").trim(),
      categories,
      fromGrokBotTeam: (l.categories ?? []).includes(TEAM_BADGE),
      avatar: { shape: l.shape ?? "", color: l.color ?? "" },
      addHref: l.addHref,
      url,
      listingUpdatedAt: l.updatedAt ?? "",
      ...detail,
    };
  });

  bots.sort((a, b) => a.name.localeCompare(b.name, "en"));
  report(
    "bots",
    writeDataset({
      id: "bots",
      source: { label: "Grok Bot Marketplace", url: LIST_URL },
      items: bots,
      validate: validateBots,
      minCount: 20,
    }),
  );
}

if (isMain(import.meta.url)) await main();
