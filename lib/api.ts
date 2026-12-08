import { JOBS } from "@/data/jobs";
import { RECIPES } from "@/data/recipes";
import { BOTS_DATASET, NEWS_DATASET, PLUGINS_DATASET, RELEASES_DATASET } from "@/lib/content/generated";
import { absoluteUrl, LAST_UPDATED_ISO, SITE_NAME } from "@/lib/site";

/**
 * The read-only JSON API served at /api/v1/<name>.json. Marketplace and
 * release data is passed through as imported, with its source and dates;
 * recipes and jobs are this guide's own content.
 */
const LICENSE_NOTE = "Imported records link to their official source. Recipes and jobs are this guide's own writing.";

export const API_ENDPOINTS = {
  bots: () => ({ ...BOTS_DATASET, items: BOTS_DATASET.items.map((b) => ({ ...b, guideUrl: absoluteUrl(`/bots/${b.slug}`) })) }),
  plugins: () => PLUGINS_DATASET,
  releases: () => RELEASES_DATASET,
  news: () => NEWS_DATASET,
  recipes: () => ({ id: "recipes", source: { label: SITE_NAME, url: absoluteUrl("/routines") }, updatedAt: LAST_UPDATED_ISO, count: RECIPES.length, items: RECIPES }),
  jobs: () => ({ id: "jobs", source: { label: SITE_NAME, url: absoluteUrl("/jobs") }, updatedAt: LAST_UPDATED_ISO, count: JOBS.length, items: JOBS }),
} as const;

export type ApiName = keyof typeof API_ENDPOINTS;

export function apiIndex() {
  const describe: Record<ApiName, string> = {
    bots: "Every Bot on the official Grok Bot Marketplace, with playbooks, routines and apps.",
    plugins: "Every plugin and connector on the official Grok Bot plugin marketplace.",
    releases: "Desktop, iPhone and Android release notes.",
    news: "Official announcements from grok.com/news.",
    recipes: "Skill and routine recipes written for this guide.",
    jobs: "Jobs you could hand over, written for this guide.",
  };
  return {
    name: `${SITE_NAME} API`,
    version: 1,
    note: LICENSE_NOTE,
    updatedAt: LAST_UPDATED_ISO,
    endpoints: (Object.keys(API_ENDPOINTS) as ApiName[]).map((name) => {
      const data = API_ENDPOINTS[name]();
      return { name, url: absoluteUrl(`/api/v1/${name}.json`), description: describe[name], count: data.count, updatedAt: data.updatedAt };
    }),
  };
}
