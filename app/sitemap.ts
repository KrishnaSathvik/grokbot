import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog";
import { NAV_PAGES } from "@/data/navigation";
import { REFERENCE_DOCS } from "@/data/reference";
import { WILD_PROJECTS } from "@/data/wild";
import { BOTS, BOTS_DATASET, CONNECTORS, NEWS_DATASET, PLUGINS_DATASET, RELEASES_DATASET } from "@/lib/content/generated";
import { pageUpdatedIso, SITE_INDEXABLE, SITE_URL } from "@/lib/site";

const day = (iso: string) => iso.slice(0, 10);
const latest = (...isos: string[]) => isos.map(day).sort().at(-1)!;

/** Pages whose content comes from an imported dataset change when that dataset does. */
function lastModified(href: string): string {
  const ref = REFERENCE_DOCS.find((d) => d.href === href);
  if (ref) return ref.checkedAt;
  switch (href) {
    case "/bots":
      return day(BOTS_DATASET.updatedAt);
    case "/plugins":
      return day(PLUGINS_DATASET.updatedAt);
    case "/whats-new":
      return latest(NEWS_DATASET.updatedAt, RELEASES_DATASET.updatedAt);
    case "/blog":
      return latest(...BLOG_POSTS.map((p) => p.modifiedAt));
    case "/in-the-wild":
      return latest(...WILD_PROJECTS.map((p) => p.lastChecked));
    default:
      return pageUpdatedIso(href);
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_INDEXABLE) return [];
  const url = (href: string) => `${SITE_URL}${href === "/" ? "/" : href}`;

  // /search is left out on purpose: it is marked noindex, since its results are just links to the pages listed here.

  const pages = NAV_PAGES.map((p) => ({
    url: url(p.href),
    lastModified: lastModified(p.href),
    changeFrequency: "weekly" as const,
    priority: p.href === "/" ? 1 : 0.8,
  }));
  const posts = BLOG_POSTS.map((p) => ({ url: url(`/blog/${p.slug}`), lastModified: p.modifiedAt, changeFrequency: "monthly" as const, priority: 0.6 }));
  const wild = WILD_PROJECTS.map((p) => ({ url: url(`/in-the-wild/${p.slug}`), lastModified: p.lastChecked, changeFrequency: "monthly" as const, priority: 0.5 }));
  const bots = BOTS.map((b) => ({ url: url(`/bots/${b.slug}`), lastModified: day(b.listingUpdatedAt), changeFrequency: "weekly" as const, priority: 0.5 }));
  const connectors = CONNECTORS.map((c) => ({ url: url(`/plugins/${c.slug}`), lastModified: day(BOTS_DATASET.updatedAt), changeFrequency: "weekly" as const, priority: 0.5 }));

  return [...pages, ...posts, ...wild, ...bots, ...connectors];
}
