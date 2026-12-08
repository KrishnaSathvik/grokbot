import type { Metadata } from "next";
import Link from "next/link";
import { PluginsExplorer, type PluginCardData } from "@/components/directory/PluginsExplorer";
import { Container } from "@/components/layout/Container";
import { ContentHeader } from "@/components/layout/ContentHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs } from "@/components/reference/ReferencePage";
import { BOTS, CONNECTORS, formatDate, PLUGIN_CATEGORIES, pluginCategoryLabel, PLUGINS, PLUGINS_DATASET } from "@/lib/content/generated";
import { pageMetadata } from "@/lib/site";

const HREF = "/plugins";
export const metadata: Metadata = pageMetadata(HREF);

function clip(s: string, n = 220) {
  return s.length > n ? `${s.slice(0, n).replace(/\s+\S*$/, "")}…` : s;
}

export default function Page() {
  const usedBy = new Map<string, number>();
  for (const b of BOTS) for (const a of b.apps) if (a.ref) usedBy.set(a.ref.slug, (usedBy.get(a.ref.slug) ?? 0) + 1);
  const cards: PluginCardData[] = [...PLUGINS]
    .sort((a, b) => Number(b.kind === "connector") - Number(a.kind === "connector") || Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name))
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      publisher: p.publisher,
      description: clip(p.description),
      categories: p.categories,
      kind: p.kind,
      url: p.url,
      usedBy: usedBy.get(p.slug) ?? 0,
    }));
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Plugins", href: HREF }])} />
      <ContentHeader eyebrow="Plugins & connectors" title={`${PLUGINS.length} plugins and connectors`} wideTitle>
        <p>
          Everything on the official{" "}
          <a href={PLUGINS_DATASET.source.url} target="_blank" rel="noopener">
            Grok Bot plugin marketplace
          </a>
          . <strong className="font-semibold">Connectors</strong> ({CONNECTORS.length}) are first-party app connections
          such as Gmail or GitHub; <strong className="font-semibold">plugins</strong> bundle skills, MCP servers and hooks
          from other publishers. Imported from the official lists; last checked {formatDate(PLUGINS_DATASET.checkedAt)}.
        </p>
        <p className="mt-4 font-display text-[14px] text-muted">
          Connectors have a page here showing the Marketplace Bots that use them. Plugins link to their official listing.
          Building your own? See <Link href="/developers">the developer guide</Link>.
        </p>
      </ContentHeader>
      <main id="main" className="pb-24 pt-2 md:pb-32">
        <Container>
          <h2 className="visually-hidden">Search and filter plugins</h2>
          <PluginsExplorer plugins={cards} categories={PLUGIN_CATEGORIES.map((id) => ({ id, label: pluginCategoryLabel(id) }))} />
        </Container>
      </main>
    </>
  );
}
