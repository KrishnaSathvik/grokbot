/**
 * Shared shapes for hand-written reference content (features, recipes,
 * glossary, reference guides, collections). Generated marketplace and
 * release data has its own types in `lib/content/generated.ts`.
 *
 * Every record that states a product fact carries at least one official
 * source link. Editorial judgement (oversight levels, suggestions) is
 * labelled as such where it is rendered.
 */
import type { BlogBlock } from "@/data/blog";

export interface SourceLink {
  label: string;
  href: string;
}

export type Oversight = "low" | "review" | "approval";

/* ---------------------------------------------------------------- Features */

export type FeatureGroup = "core" | "automation" | "collaboration" | "extend" | "admin";

export interface Feature {
  slug: string;
  name: string;
  group: FeatureGroup;
  /** One sentence: what it is. */
  summary: string;
  /** Two to four short paragraphs: how it works, in plain English. */
  body: string[];
  /** Concrete things you can do with it. */
  points: string[];
  /** Limits, caveats and plan restrictions stated in official docs. */
  limits: string[];
  /** Official docs, guides or release notes this entry is based on. */
  sources: SourceLink[];
  /** Internal pages on this site that go deeper. */
  related?: SourceLink[];
}

/* ---------------------------------------------------------------- Glossary */

export interface GlossaryTerm {
  slug: string;
  term: string;
  definition: string;
  /** Other names the product or community uses for the same thing. */
  aliases?: string[];
  /** Internal hrefs on this site. */
  seeAlso?: string[];
  source?: SourceLink;
}

/* ----------------------------------------------------------------- Recipes */

export type RecipeKind = "skill" | "routine";

export type RecipeArea =
  | "Engineering"
  | "Marketing"
  | "Sales"
  | "Support"
  | "Operations"
  | "Finance"
  | "Research"
  | "Content"
  | "Job search"
  | "Personal admin";

export type RoutineTriggerKind = "schedule" | "event" | "watch" | "manual";

export interface Recipe {
  slug: string;
  kind: RecipeKind;
  title: string;
  area: RecipeArea;
  /** One sentence. */
  summary: string;
  /** For routines: how it starts. Omit for skills. */
  trigger?: { kind: RoutineTriggerKind; detail: string };
  /** The copyable instruction text a person pastes to their Bot. Original wording. */
  prompt: string;
  prerequisites: string[];
  /** Connectors / apps it needs, by product name (e.g. "GitHub", "Gmail"). */
  tools: string[];
  /** What you get back. */
  outputs: string[];
  /** What the Bot must be allowed to do. */
  permissions: string[];
  /** Actions that must wait for a person's yes. */
  approvals: string[];
  /** What should happen when something fails or is missing. */
  onFailure: string;
  /** Editorial suggestion, not a product setting. */
  oversight: Oversight;
}

/* ------------------------------------------------------- Reference guides */

export interface ReferenceSection {
  id: string;
  title: string;
  blocks: BlogBlock[];
}

/** A long-form, docs-grounded reference page such as /security or /team-bots. */
export interface ReferenceDoc {
  href: string;
  eyebrow: string;
  /** H1. */
  title: string;
  seoTitle: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  /** Short intro under the title. */
  intro: string;
  /** ISO date the content was checked against its sources. */
  checkedAt: string;
  sections: ReferenceSection[];
  sources: SourceLink[];
  related?: SourceLink[];
}

/* ------------------------------------------------------------- Collections */

export type CollectionItemKind = "bot" | "recipe" | "plugin" | "job" | "page";

export interface CollectionItem {
  kind: CollectionItemKind;
  /** Bot slug, recipe slug, plugin/connector slug, job slug, or internal href for "page". */
  ref: string;
  /** Why it is in the set. */
  note: string;
}

export interface Collection {
  slug: string;
  title: string;
  summary: string;
  audience: string;
  items: CollectionItem[];
}
