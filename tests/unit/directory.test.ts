import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { BLOG_POSTS } from "@/data/blog";
import { COLLECTIONS } from "@/data/collections";
import { FEATURES, FEATURE_GROUPS } from "@/data/features";
import { GLOSSARY } from "@/data/glossary";
import { NAV_PAGES } from "@/data/navigation";
import { RECIPES } from "@/data/recipes";
import { REFERENCE_DOCS } from "@/data/reference";
import { ALL_SEO_PATHS, ogPath, seoPage } from "@/data/seo";
import { API_ENDPOINTS, apiIndex } from "@/lib/api";
import { resolveCollectionItem } from "@/lib/content/collections";
import {
  BOTS,
  BOTS_DATASET,
  COMMUNITY_DATASET,
  CONNECTORS,
  NEWS_DATASET,
  PLUGINS,
  PLUGINS_DATASET,
  RELEASES,
  RELEASES_DATASET,
} from "@/lib/content/generated";
import { suggestedOversight } from "@/lib/content/oversight";
import { llmsFullTxt, llmsTxt } from "@/lib/llms";
import { buildSearchIndex } from "@/lib/search/index";
import {
  validateBots,
  validateCommunity,
  validateDatasetShape,
  validateNews,
  validatePlugins,
  validateReleases,
} from "@/lib/validation/generated";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const unique = (xs: string[]) => new Set(xs).size === xs.length;
const isHttps = (u: string) => {
  try {
    return new URL(u).protocol === "https:";
  } catch {
    return false;
  }
};

describe("imported datasets", () => {
  it("are valid and non-empty", () => {
    for (const ds of [BOTS_DATASET, PLUGINS_DATASET, RELEASES_DATASET, NEWS_DATASET, COMMUNITY_DATASET]) {
      expect(validateDatasetShape(ds)).toEqual([]);
      expect(ds.count).toBe(ds.items.length);
    }
    expect(validateBots(BOTS_DATASET.items)).toEqual([]);
    expect(validatePlugins(PLUGINS_DATASET.items)).toEqual([]);
    expect(validateReleases(RELEASES_DATASET.items)).toEqual([]);
    expect(validateNews(NEWS_DATASET.items)).toEqual([]);
    expect(validateCommunity(COMMUNITY_DATASET.items)).toEqual([]);
    expect(BOTS.length).toBeGreaterThan(50);
    expect(PLUGINS.length).toBeGreaterThan(400);
    expect(CONNECTORS.length).toBeGreaterThan(10);
    expect(RELEASES.length).toBeGreaterThan(20);
  });

  it("keep releases newest first", () => {
    const dates = RELEASES.map((r) => r.date);
    expect([...dates].sort().reverse()).toEqual(dates);
  });

  it("give every Bot a suggested oversight level with a reason", () => {
    for (const b of BOTS) {
      const o = suggestedOversight(b);
      expect(["low", "review", "approval"]).toContain(o.level);
      expect(o.reason.length).toBeGreaterThan(20);
    }
  });
});

describe("hand-written reference content", () => {
  it("features are unique, grouped and sourced", () => {
    expect(unique(FEATURES.map((f) => f.slug))).toBe(true);
    const groups = new Set(FEATURE_GROUPS.map((g) => g.id));
    for (const f of FEATURES) {
      expect(f.slug).toMatch(SLUG);
      expect(groups.has(f.group)).toBe(true);
      expect(f.sources.length).toBeGreaterThan(0);
      for (const s of f.sources) expect(isHttps(s.href)).toBe(true);
      for (const r of f.related ?? []) expect(r.href.startsWith("/")).toBe(true);
    }
  });

  it("glossary terms are unique, alphabetical and sourced", () => {
    expect(unique(GLOSSARY.map((t) => t.slug))).toBe(true);
    // Symbol-led terms such as "@bot" come first; the rest are A–Z.
    const keys = GLOSSARY.filter((t) => /^[a-z0-9]/i.test(t.term)).map((t) => t.term.toLowerCase());
    expect([...keys].sort((a, b) => a.localeCompare(b))).toEqual(keys);
    for (const t of GLOSSARY) {
      expect(t.definition.length).toBeGreaterThan(20);
      if (t.source) expect(isHttps(t.source.href)).toBe(true);
    }
  });

  it("recipes are unique and complete; only routines have triggers", () => {
    expect(unique(RECIPES.map((r) => r.slug))).toBe(true);
    for (const r of RECIPES) {
      expect(r.slug).toMatch(SLUG);
      expect(r.prompt.length).toBeGreaterThan(200);
      expect(r.outputs.length).toBeGreaterThan(0);
      expect(r.onFailure.length).toBeGreaterThan(10);
      if (r.kind === "routine") expect(r.trigger).toBeDefined();
      else expect(r.trigger).toBeUndefined();
    }
    expect(RECIPES.filter((r) => r.kind === "skill").length).toBeGreaterThan(10);
    expect(RECIPES.filter((r) => r.kind === "routine").length).toBeGreaterThan(10);
  });

  it("reference docs have unique section ids, sources and SEO lengths", () => {
    expect(unique(REFERENCE_DOCS.map((d) => d.href))).toBe(true);
    for (const d of REFERENCE_DOCS) {
      expect(unique(d.sections.map((s) => s.id))).toBe(true);
      expect(d.sources.length).toBeGreaterThan(2);
      expect(d.seoTitle.length).toBeLessThanOrEqual(70);
      expect(d.description.length).toBeLessThanOrEqual(170);
    }
  });

  it("every collection item resolves to a real page", () => {
    expect(unique(COLLECTIONS.map((c) => c.slug))).toBe(true);
    for (const c of COLLECTIONS) for (const it of c.items) expect(() => resolveCollectionItem(it)).not.toThrow();
  });

  it("blog has the December posts with unique slugs", () => {
    expect(BLOG_POSTS.length).toBeGreaterThanOrEqual(32);
    expect(unique(BLOG_POSTS.map((p) => p.slug))).toBe(true);
  });
});

describe("site surfaces", () => {
  it("every navigation page has SEO data and an OG image", () => {
    for (const p of NAV_PAGES) {
      expect(ALL_SEO_PATHS).toContain(p.href);
      expect(seoPage(p.href).title.length).toBeGreaterThan(10);
      expect(existsSync(join(process.cwd(), "public", ogPath(p.href).slice(1)))).toBe(true);
    }
  });

  it("internal links in content point at real pages", () => {
    const known = new Set([...NAV_PAGES.map((p) => p.href), ...BLOG_POSTS.map((p) => `/blog/${p.slug}`), ...BOTS.map((b) => `/bots/${b.slug}`), ...CONNECTORS.map((c) => `/plugins/${c.slug}`), "/search"]);
    const hrefs = [
      ...FEATURES.flatMap((f) => (f.related ?? []).map((r) => r.href)),
      ...GLOSSARY.flatMap((t) => t.seeAlso ?? []),
      ...REFERENCE_DOCS.flatMap((d) => (d.related ?? []).map((r) => r.href)),
      ...BLOG_POSTS.flatMap((p) => p.related.map((r) => r.href)),
    ].map((h) => h.split(/[#?]/)[0]);
    const missing = [...new Set(hrefs)].filter((h) => h.startsWith("/") && !known.has(h) && !h.startsWith("/in-the-wild"));
    expect(missing).toEqual([]);
  });

  it("search index covers every kind of content", () => {
    const index = buildSearchIndex();
    const kinds = new Set(index.map((e) => e.k));
    for (const k of ["Page", "Bot", "Connector", "Plugin", "Recipe", "Job", "Term", "Post", "Release", "Feature", "Project"]) expect(kinds.has(k as never)).toBe(true);
  });

  it("API index lists every endpoint with counts", () => {
    const idx = apiIndex();
    expect(idx.endpoints.map((e) => e.name)).toEqual(Object.keys(API_ENDPOINTS));
    for (const e of idx.endpoints) expect(e.count).toBeGreaterThan(0);
  });

  it("llms.txt lists every navigation page", () => {
    const txt = llmsTxt();
    for (const p of NAV_PAGES) expect(txt).toContain(p.label);
    expect(txt).not.toMatch(/\bxAI\b/);
    expect(llmsFullTxt().length).toBeGreaterThan(txt.length);
  });
});
