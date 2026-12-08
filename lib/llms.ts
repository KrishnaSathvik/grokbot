import { BLOG_POSTS } from "@/data/blog";
import { COST } from "@/data/cost";
import { FEATURE_GROUPS, FEATURES } from "@/data/features";
import { GLOSSARY } from "@/data/glossary";
import { NAV_GROUPS } from "@/data/navigation";
import { RECIPES } from "@/data/recipes";
import { REFERENCE_DOCS } from "@/data/reference";
import { seoPage } from "@/data/seo";
import { BOTS, CONNECTORS, latestRelease, PLATFORM_LABELS, PLUGINS, type ReleasePlatform } from "@/lib/content/generated";
import { absoluteUrl, LAST_UPDATED_ISO } from "@/lib/site";

const PLATFORMS: ReleasePlatform[] = ["desktop", "iphone", "android"];

function header(): string[] {
  const latest = PLATFORMS.map((p) => latestRelease(p))
    .filter((r) => r !== undefined)
    .map((r) => `${PLATFORM_LABELS[r.platform]} ${r.version} (${r.date})`)
    .join(", ");
  return [
    "# Grok Bot Explained",
    "",
    "> An independent, plain-English guide to Grok Bot, SpaceXSI's always-on AI helpers: what it is, how it works, what it costs, what to trust it with, and every Bot, plugin and release on the official marketplaces. Not affiliated with SpaceXSI.",
    "",
    `Last updated ${LAST_UPDATED_ISO}. Marketplace, plugin, release and announcement data is imported from official pages and re-checked before each release of this guide.`,
    "",
    "## Key facts",
    "- Maker: SpaceXSI. Grok Bot 1.0 was released on 11 November 2026.",
    "- Grok Build is the new name for Cursor (30 November 2026).",
    `- Price: ${COST.intro}`,
    `- Latest app releases: ${latest}.`,
    `- Official marketplaces: ${BOTS.length} Bots at https://grok.com/marketplace/bots and ${PLUGINS.length} plugins and connectors (${CONNECTORS.length} connectors).`,
    "",
  ];
}

export function llmsTxt(): string {
  const lines = header();
  for (const g of NAV_GROUPS) {
    lines.push(`## ${g.label}`);
    for (const p of g.pages) lines.push(`- [${p.label}](${absoluteUrl(p.href)}): ${seoPage(p.href).description}`);
    lines.push("");
  }
  lines.push("## Data");
  lines.push(`- [JSON API index](${absoluteUrl("/api/v1/index.json")}): Bots, plugins, releases, announcements, recipes and jobs as JSON`);
  lines.push(`- [RSS](${absoluteUrl("/rss.xml")}): guides, announcements and releases`);
  lines.push("");
  lines.push("## Optional");
  lines.push(`- [Full text](${absoluteUrl("/llms-full.txt")}): features, glossary, reference pages and recipe titles in one file`);
  for (const p of BLOG_POSTS) lines.push(`- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.description}`);
  return `${lines.join("\n")}\n`;
}

export function llmsFullTxt(): string {
  const lines = header();
  lines.push("## Features");
  for (const g of FEATURE_GROUPS) {
    lines.push(`### ${g.title}`);
    for (const f of FEATURES.filter((x) => x.group === g.id)) {
      lines.push(`#### ${f.name}`, f.summary, ...f.body, "Limits:", ...f.limits.map((l) => `- ${l}`), `Sources: ${f.sources.map((s) => s.href).join(", ")}`, "");
    }
  }
  for (const d of REFERENCE_DOCS) {
    lines.push(`## ${d.title}`, `URL: ${absoluteUrl(d.href)} (checked ${d.checkedAt})`, d.intro, "");
    for (const s of d.sections) {
      lines.push(`### ${s.title}`);
      for (const b of s.blocks) {
        if (b.type === "h2" || b.type === "h3") lines.push(`#### ${b.text}`);
        else if (b.type === "ul") lines.push(...(b.items ?? []).map((i) => `- ${i}`));
        else if (b.type === "table") lines.push(`| ${(b.headers ?? []).join(" | ")} |`, ...(b.rows ?? []).map((r) => `| ${r.join(" | ")} |`));
        else if (b.text) lines.push(b.text);
      }
      lines.push("");
    }
    lines.push(`Sources: ${d.sources.map((s) => s.href).join(", ")}`, "");
  }
  lines.push("## Glossary");
  for (const t of GLOSSARY) lines.push(`- ${t.term}: ${t.definition}`);
  lines.push("", "## Recipes");
  for (const r of RECIPES) lines.push(`- ${r.title} (${r.kind}, ${r.area}): ${r.summary} ${absoluteUrl(`/${r.kind === "skill" ? "skills" : "routines"}#${r.slug}`)}`);
  lines.push("", "## Marketplace Bots");
  for (const b of BOTS) lines.push(`- ${b.name} by ${b.creator}: ${b.summary} ${absoluteUrl(`/bots/${b.slug}`)}`);
  return `${lines.join("\n")}\n`;
}
