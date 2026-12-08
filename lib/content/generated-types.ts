/**
 * Types for data imported from official sources by `scripts/sync-*.ts` and
 * stored in `data/generated/*.json`. Every record keeps a link to its
 * original page. Shared by the sync scripts, the site and the tests, so this
 * file uses no path aliases.
 */

export interface Dataset<T> {
  /** Stable dataset id, e.g. "bots". */
  id: string;
  /** Where the records came from. */
  source: { label: string; url: string; license?: string };
  /** When the records last changed (ISO). Not bumped when a sync finds nothing new. */
  updatedAt: string;
  /** When a sync last confirmed the source (ISO). */
  checkedAt: string;
  /** sha256 of the serialized items, for change detection. */
  hash: string;
  count: number;
  items: T[];
}

/* ------------------------------------------------------------------- Bots */

export interface BotKnowledge {
  label: string;
  text: string;
}

export interface BotPlaybook {
  name: string;
  description: string;
}

export interface BotRoutine {
  name: string;
  description: string;
  /** The listing says the job is off until you turn it on. */
  disabledByDefault: boolean;
}

export interface BotApp {
  name: string;
  description: string;
  /** Connector or plugin slug on the official marketplace, when linked. */
  ref?: { kind: "connector" | "plugin"; slug: string };
  optional: boolean;
}

export interface MarketplaceBot {
  slug: string;
  name: string;
  creator: string;
  handle: string | null;
  summary: string;
  /** Marketplace categories, without the "From Grok Bot Team" badge. */
  categories: string[];
  /** Listed under "From Grok Bot Team". */
  fromGrokBotTeam: boolean;
  /** The listing's avatar, in the official shape and colour vocabulary. */
  avatar: { shape: string; color: string };
  /** "Add to Grok Bot" link. */
  addHref: string;
  /** Official listing page. */
  url: string;
  listingUpdatedAt: string;
  knows: BotKnowledge[];
  playbooks: BotPlaybook[];
  routines: BotRoutine[];
  apps: BotApp[];
}

/* ---------------------------------------------------------------- Plugins */

export interface MarketplacePlugin {
  /** Unique slug derived from the official path, e.g. "supabase-supabase" or "gmail". */
  slug: string;
  name: string;
  publisher: string;
  description: string;
  /** Official category ids, e.g. "PRODUCTIVITY". */
  categories: string[];
  /** Connectors are first-party app integrations; plugins bundle skills, MCP servers, hooks. */
  kind: "connector" | "plugin";
  url: string;
  featured: boolean;
  /** ISO date the listing was created. */
  createdAt: string | null;
}

/* --------------------------------------------------------------- Releases */

export type ReleasePlatform = "desktop" | "iphone" | "android";

export interface ReleaseNoteSection {
  heading: string;
  items: string[];
}

export interface Release {
  /** e.g. "desktop-1.7.0". */
  id: string;
  platform: ReleasePlatform;
  version: string;
  title: string;
  /** ISO date. */
  date: string;
  url: string;
  sections: ReleaseNoteSection[];
}

/* ------------------------------------------------------------------- News */

export interface NewsPost {
  slug: string;
  title: string;
  description: string;
  /** Official product tag, e.g. "bot", "build", "grok". */
  product: string;
  date: string;
  url: string;
}

/* -------------------------------------------------------------- Community */

export interface CommunityCollection {
  slug: string;
  name: string;
  tagline: string;
  url: string;
  updatedAt: string | null;
}

export interface CommunitySnapshot {
  name: string;
  url: string;
  repoUrl: string;
  license: string;
  /** When the community source says it last generated its data. */
  sourceGeneratedAt: string;
  /** True when the source hadn't regenerated in over 30 days at check time. */
  stale: boolean;
  counts: Record<string, number>;
  collections: CommunityCollection[];
}
