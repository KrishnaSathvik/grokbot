import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BotAvatar } from "@/components/directory/BotAvatar";
import { Container } from "@/components/layout/Container";
import { ContentHeader } from "@/components/layout/ContentHeader";
import { ReadingContainer } from "@/components/layout/ReadingContainer";
import { breadcrumbs, RelatedLinks, SourceList } from "@/components/reference/ReferencePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { RECIPES } from "@/data/recipes";
import { botsUsing, connector, CONNECTORS, pluginCategoryLabel } from "@/lib/content/generated";
import { articleMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CONNECTORS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = connector(slug);
  if (!c) return {};
  return articleMetadata({
    href: `/plugins/${c.slug}`,
    title: `${c.name} Connector for Grok Bot — What It Does and Who Uses It`.length > 65 ? `${c.name} Connector for Grok Bot, Explained` : `${c.name} Connector for Grok Bot — What It Does and Who Uses It`,
    description: `What the ${c.name} connector lets a Grok Bot do, which Marketplace Bots use it, and recipes that need it.`,
    ogTitle: `${c.name} for Grok Bot`,
    ogDescription: `The ${c.name} connector, the Bots that use it and recipes that need it.`,
    ogImageHref: "/plugins",
  });
}

function sameTool(tool: string, name: string) {
  const t = tool.toLowerCase();
  const n = name.toLowerCase();
  return t === n || t.startsWith(`${n} `) || n.endsWith(` ${t}`);
}

export default async function ConnectorPage({ params }: Props) {
  const { slug } = await params;
  const c = connector(slug);
  if (!c) notFound();
  const bots = botsUsing("connector", c.slug);
  const recipes = RECIPES.filter((r) => r.tools.some((t) => sameTool(t, c.name)));
  const href = `/plugins/${c.slug}`;
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Plugins", href: "/plugins" }, { name: c.name, href }])} />
      <ContentHeader eyebrow={`Connector · ${c.categories.map(pluginCategoryLabel).join(" · ")}`} title={`${c.name} for Grok Bot`}>
        <p>{c.description}</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a href={c.url} target="_blank" rel="noopener" className="pill no-underline">
            Official listing <span aria-hidden="true">↗</span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </ContentHeader>
      <main id="main" className="border-t border-rule pb-24 pt-10 md:pb-32">
        <Container>
          <ReadingContainer className="prose-flow text-body">
            <h2 className="text-[clamp(1.5rem,2.5vw,1.875rem)]">Marketplace Bots that use {c.name} ({bots.length})</h2>
            {bots.length === 0 ? (
              <p className="text-muted">No Marketplace Bot lists {c.name} as one of its apps right now.</p>
            ) : (
              <ul className="list-none space-y-3 p-0">
                {bots.map((b) => {
                  const app = b.apps.find((a) => a.ref?.slug === c.slug);
                  return (
                    <li key={b.slug} className="flex items-start gap-3 border-t border-rule pt-3">
                      <BotAvatar shape={b.avatar.shape} color={b.avatar.color} size={36} />
                      <div className="min-w-0">
                        <Link href={`/bots/${b.slug}`} className="font-display font-semibold">
                          {b.name}
                        </Link>
                        {app?.optional ? <span className="ml-2 text-[13px] text-muted">optional</span> : null}
                        <p className="text-[15.5px] text-muted">{app?.description || b.summary}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {recipes.length > 0 ? (
              <>
                <h2 className="!mt-14 text-[clamp(1.5rem,2.5vw,1.875rem)]">Recipes that need {c.name}</h2>
                <ul className="list-none space-y-3 p-0">
                  {recipes.map((r) => (
                    <li key={r.slug} className="border-t border-rule pt-3">
                      <Link href={`/${r.kind === "skill" ? "skills" : "routines"}#${r.slug}`} className="font-display font-semibold">
                        {r.title}
                      </Link>
                      <p className="text-[15.5px] text-muted">{r.summary}</p>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <aside className="!mt-14 border border-ink p-5 font-display">
              <p className="eyebrow text-muted">This guide&rsquo;s suggestion</p>
              <p className="mt-2 text-[15.5px] leading-[1.55] text-muted">
                Connect an app to the Bot that needs it, not to every Bot. Anything that sends, publishes, pays or deletes
                should wait for your yes. <Link href="/security">How approvals work</Link>.
              </p>
            </aside>

            <SourceList sources={[{ label: `${c.name} on the Grok Bot plugin marketplace`, href: c.url }]} title="Source" />
            <RelatedLinks
              links={[
                { label: "All plugins & connectors", href: "/plugins" },
                { label: "Bot directory", href: "/bots" },
                { label: "Features", href: "/features" },
              ]}
            />
          </ReadingContainer>
        </Container>
      </main>
    </>
  );
}
