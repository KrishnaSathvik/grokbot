/**
 * Typed access to the imported datasets in data/generated/. Pages import from
 * here, never from the JSON directly, so a schema change has one place to land.
 */
import botsJson from "@/data/generated/bots.json";
import communityJson from "@/data/generated/community.json";
import newsJson from "@/data/generated/news.json";
import pluginsJson from "@/data/generated/plugins.json";
import releasesJson from "@/data/generated/releases.json";
import type {
  CommunitySnapshot,
  Dataset,
  MarketplaceBot,
  MarketplacePlugin,
  NewsPost,
  Release,
  ReleasePlatform,
} from "./generated-types";

export type * from "./generated-types";

export const BOTS_DATASET = botsJson as Dataset<MarketplaceBot>;
export const PLUGINS_DATASET = pluginsJson as Dataset<MarketplacePlugin>;
export const RELEASES_DATASET = releasesJson as Dataset<Release>;
export const NEWS_DATASET = newsJson as Dataset<NewsPost>;
export const COMMUNITY_DATASET = communityJson as Dataset<CommunitySnapshot>;

export const BOTS = BOTS_DATASET.items;
/** Official listings with no category; shown as "Other" so category counts cover every listing. */
export const OTHER_CATEGORY = "OTHER";

/**
 * Some official listings have no description, or a broken placeholder such as
 * "$$4f" (the marketplace page itself shows "$4f"). Show a plain fallback instead.
 */
function cleanPlugin(p: MarketplacePlugin): MarketplacePlugin {
  const raw = p.description.trim();
  const description = !raw || /^\$+[0-9a-z]{1,6}$/i.test(raw) ? "No description on the official listing." : raw;
  return { ...p, description, categories: p.categories.length ? p.categories : [OTHER_CATEGORY] };
}

export const PLUGINS = PLUGINS_DATASET.items.map(cleanPlugin);
export const RELEASES = RELEASES_DATASET.items;
export const NEWS = NEWS_DATASET.items;
export const COMMUNITY = COMMUNITY_DATASET.items[0];

/* ------------------------------------------------------------------- Bots */

export const BOT_CATEGORIES = [...new Set(BOTS.flatMap((b) => b.categories))].sort();

export function bot(slug: string): MarketplaceBot | undefined {
  return BOTS.find((b) => b.slug === slug);
}

/** Bots that connect to a given connector or plugin. */
export function botsUsing(kind: MarketplacePlugin["kind"], slug: string): MarketplaceBot[] {
  return BOTS.filter((b) => b.apps.some((a) => a.ref?.kind === kind && a.ref.slug === slug));
}

/** Other Bots sharing a category, most overlapping first. */
export function relatedBots(b: MarketplaceBot, limit = 4): MarketplaceBot[] {
  return BOTS.filter((o) => o.slug !== b.slug)
    .map((o) => ({ o, score: o.categories.filter((c) => b.categories.includes(c)).length }))
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score || x.o.name.localeCompare(y.o.name))
    .slice(0, limit)
    .map((x) => x.o);
}

/* ---------------------------------------------------------------- Plugins */

export const CONNECTORS = PLUGINS.filter((p) => p.kind === "connector");

const CATEGORY_LABELS: Record<string, string> = {
  AGENT_ORCHESTRATION: "Agent orchestration",
  BUSINESS_OPERATIONS: "Business operations",
  DATA_ANALYTICS: "Data & analytics",
  DATABASES: "Databases",
  DESIGN: "Design",
  DEVELOPER_TOOLS: "Developer tools",
  DEVOPS: "DevOps",
  FINANCE_AND_LEGAL: "Finance & legal",
  INBOX_AND_COLLABORATION: "Inbox & collaboration",
  INFRASTRUCTURE: "Infrastructure",
  LANGUAGES_AND_FRAMEWORKS: "Languages & frameworks",
  MARKETING: "Marketing",
  OBSERVABILITY: "Observability",
  PRODUCTIVITY: "Productivity",
  RESEARCH: "Research",
  SALES: "Sales",
  SECURITY: "Security",
  TRAVEL_AND_LIFESTYLE: "Travel & lifestyle",
  OTHER: "Other",
};

export function pluginCategoryLabel(id: string): string {
  return CATEGORY_LABELS[id] ?? id.charAt(0) + id.slice(1).toLowerCase().replace(/_/g, " ");
}

export const PLUGIN_CATEGORIES = [...new Set(PLUGINS.flatMap((p) => p.categories))].sort(
  (a, b) => Number(a === OTHER_CATEGORY) - Number(b === OTHER_CATEGORY) || pluginCategoryLabel(a).localeCompare(pluginCategoryLabel(b)),
);

export function connector(slug: string): MarketplacePlugin | undefined {
  return CONNECTORS.find((c) => c.slug === slug);
}

/* --------------------------------------------------------------- Releases */

export const PLATFORM_LABELS: Record<ReleasePlatform, string> = { desktop: "Desktop", iphone: "iPhone", android: "Android" };

export function latestRelease(platform: ReleasePlatform): Release | undefined {
  return RELEASES.find((r) => r.platform === platform);
}

/* ------------------------------------------------------------------- News */

/** Grok Bot announcements plus the platform news that changed how Bot is bought or named. */
const RELATED_NEWS = new Set(["x-subscription", "cursor-is-now-grok-build", "grok-connectors", "grok-automations", "grok-skills"]);
export const BOT_NEWS = NEWS.filter((n) => n.product === "bot" || RELATED_NEWS.has(n.slug));

/* ------------------------------------------------------------- Formatting */

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }): string {
  return new Date(`${iso.slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-US", { ...opts, timeZone: "UTC" });
}
