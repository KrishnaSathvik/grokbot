import { RECIPES } from "@/data/recipes";
import { seoPage } from "@/data/seo";
import { BLOG_POSTS } from "@/data/blog";
import { bot, connector } from "./generated";
import type { CollectionItem } from "./types";

export interface ResolvedItem {
  title: string;
  href: string;
  avatar?: { shape: string; color: string };
}

/** Turns a collection item's ref into a title and an internal link. Throws on a broken ref. */
export function resolveCollectionItem(it: CollectionItem): ResolvedItem {
  switch (it.kind) {
    case "bot": {
      const b = bot(it.ref);
      if (!b) throw new Error(`Unknown bot in collection: ${it.ref}`);
      return { title: b.name, href: `/bots/${b.slug}`, avatar: b.avatar };
    }
    case "recipe": {
      const r = RECIPES.find((x) => x.slug === it.ref);
      if (!r) throw new Error(`Unknown recipe in collection: ${it.ref}`);
      return { title: r.title, href: `/${r.kind === "skill" ? "skills" : "routines"}#${r.slug}` };
    }
    case "plugin": {
      const c = connector(it.ref);
      if (!c) throw new Error(`Unknown connector in collection: ${it.ref}`);
      return { title: c.name, href: `/plugins/${c.slug}` };
    }
    case "job":
      return { title: it.ref, href: `/jobs#job-${it.ref}` };
    case "page": {
      if (it.ref.startsWith("/blog/")) {
        const p = BLOG_POSTS.find((x) => `/blog/${x.slug}` === it.ref);
        if (!p) throw new Error(`Unknown blog post in collection: ${it.ref}`);
        return { title: p.title, href: it.ref };
      }
      return { title: seoPage(it.ref).headline, href: it.ref };
    }
  }
}
