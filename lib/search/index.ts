import { BLOG_POSTS } from "@/data/blog";
import { FEATURES } from "@/data/features";
import { GLOSSARY } from "@/data/glossary";
import { JOBS } from "@/data/jobs";
import { NAV_PAGES } from "@/data/navigation";
import { RECIPES } from "@/data/recipes";
import { REFERENCE_DOCS } from "@/data/reference";
import { seoPage } from "@/data/seo";
import { WILD_PROJECTS } from "@/data/wild";
import { BOTS, CONNECTORS, PLATFORM_LABELS, PLUGINS, RELEASES } from "@/lib/content/generated";

export type SearchKind = "Page" | "Bot" | "Connector" | "Plugin" | "Recipe" | "Job" | "Term" | "Post" | "Release" | "Feature" | "Project" | "Section";

export interface SearchEntry {
  /** Kind of result, shown as a label. */
  k: SearchKind;
  /** Title. */
  t: string;
  /** Short description. */
  d: string;
  /** Link: internal path, or an absolute official URL. */
  h: string;
  /** Extra text that is searched but not shown. */
  x?: string;
}

const clip = (s: string, n = 180) => (s.length > n ? `${s.slice(0, n).replace(/\s+\S*$/, "")}…` : s);

/** Everything on the site that a visitor might look for, flattened for client-side search. */
export function buildSearchIndex(): SearchEntry[] {
  const out: SearchEntry[] = [];
  for (const p of NAV_PAGES) {
    const seo = seoPage(p.href);
    out.push({ k: "Page", t: p.label, d: seo.description, h: p.href, x: seo.title });
  }
  for (const d of REFERENCE_DOCS) {
    for (const s of d.sections) {
      const text = s.blocks.map((b) => [b.text, ...(b.items ?? [])].join(" ")).join(" ");
      out.push({ k: "Section", t: `${s.title}`, d: `${d.eyebrow} · ${clip(text, 140)}`, h: `${d.href}#${s.id}`, x: clip(text, 600) });
    }
  }
  for (const f of FEATURES) out.push({ k: "Feature", t: f.name, d: f.summary, h: `/features#${f.slug}`, x: f.points.join(" ") });
  for (const b of BOTS) out.push({ k: "Bot", t: b.name, d: clip(b.summary), h: `/bots/${b.slug}`, x: `${b.creator} ${b.categories.join(" ")} ${b.apps.map((a) => a.name).join(" ")}` });
  for (const c of CONNECTORS) out.push({ k: "Connector", t: c.name, d: clip(c.description), h: `/plugins/${c.slug}` });
  for (const p of PLUGINS) if (p.kind === "plugin") out.push({ k: "Plugin", t: p.name, d: clip(p.description, 120), h: p.url, x: p.publisher });
  for (const r of RECIPES) out.push({ k: "Recipe", t: r.title, d: r.summary, h: `/${r.kind === "skill" ? "skills" : "routines"}#${r.slug}`, x: `${r.area} ${r.tools.join(" ")}` });
  for (const j of JOBS) out.push({ k: "Job", t: j.title, d: j.description, h: `/jobs#job-${j.slug}`, x: j.category });
  for (const g of GLOSSARY) out.push({ k: "Term", t: g.term, d: clip(g.definition), h: `/glossary#${g.slug}`, x: (g.aliases ?? []).join(" ") });
  for (const p of BLOG_POSTS) out.push({ k: "Post", t: p.title, d: p.description, h: `/blog/${p.slug}`, x: p.category });
  for (const w of WILD_PROJECTS) out.push({ k: "Project", t: w.project, d: clip(w.whatItDoes), h: `/in-the-wild/${w.slug}`, x: w.creator });
  for (const r of RELEASES) out.push({ k: "Release", t: `${PLATFORM_LABELS[r.platform]} ${r.version}: ${r.title}`, d: r.date, h: `/changelog#${r.id}`, x: clip(r.sections.flatMap((s) => s.items).join(" "), 800) });
  return out;
}
