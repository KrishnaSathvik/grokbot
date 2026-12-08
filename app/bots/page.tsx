import type { Metadata } from "next";
import Link from "next/link";
import { BotsExplorer, type BotCardData } from "@/components/directory/BotsExplorer";
import { Container } from "@/components/layout/Container";
import { ContentHeader } from "@/components/layout/ContentHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs } from "@/components/reference/ReferencePage";
import { BOT_CATEGORIES, BOTS, BOTS_DATASET, formatDate } from "@/lib/content/generated";
import { OVERSIGHT_TEXT, suggestedOversight } from "@/lib/content/oversight";
import { absoluteUrl, pageMetadata } from "@/lib/site";

const HREF = "/bots";
export const metadata: Metadata = pageMetadata(HREF);

export default function Page() {
  const cards: BotCardData[] = BOTS.map((b) => ({
    slug: b.slug,
    name: b.name,
    creator: b.creator,
    summary: b.summary,
    categories: b.categories,
    avatar: b.avatar,
    fromGrokBotTeam: b.fromGrokBotTeam,
    apps: b.apps.map((a) => a.name),
    routines: b.routines.length,
    oversight: OVERSIGHT_TEXT[suggestedOversight(b).level],
  }));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Grok Bot Marketplace directory",
      numberOfItems: BOTS.length,
      itemListElement: BOTS.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, url: absoluteUrl(`/bots/${b.slug}`) })),
    },
    breadcrumbs([{ name: "Bots", href: HREF }]),
  ];
  return (
    <>
      <JsonLd data={jsonLd} />
      <ContentHeader eyebrow="Bot directory" title={`${BOTS.length} Marketplace Bots, explained`} wideTitle>
        <p>
          Every Bot listed on the official{" "}
          <a href={BOTS_DATASET.source.url} target="_blank" rel="noopener">
            Grok Bot Marketplace
          </a>
          , with the apps it connects to, the routines it can run and what to check before you add it. Listings are
          imported from the Marketplace and checked daily; last changed {formatDate(BOTS_DATASET.updatedAt)}.
        </p>
        <p className="mt-4 font-display text-[14px] text-muted">
          Avatars are drawn from each listing&rsquo;s official shape and colour names, not copied images. The oversight
          label is this guide&rsquo;s suggestion. New to the Marketplace? Read <Link href="/templates">how templates work</Link>.
        </p>
      </ContentHeader>
      <main id="main" className="pb-24 pt-2 md:pb-32">
        <Container>
          <h2 className="visually-hidden">Search and filter the Bots</h2>
          <BotsExplorer bots={cards} categories={BOT_CATEGORIES} />
        </Container>
      </main>
    </>
  );
}
