import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BotAvatar } from "@/components/directory/BotAvatar";
import { Container } from "@/components/layout/Container";
import { ReadingContainer } from "@/components/layout/ReadingContainer";
import { breadcrumbs, RelatedLinks, SourceList } from "@/components/reference/ReferencePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { bot, BOTS, connector, formatDate, PLUGINS, relatedBots, type BotApp } from "@/lib/content/generated";
import { OVERSIGHT_TEXT, suggestedOversight } from "@/lib/content/oversight";
import { absoluteUrl, articleMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return BOTS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const b = bot(slug);
  if (!b) return {};
  const title = `${b.name} — Grok Bot Marketplace Bot Explained`;
  return articleMetadata({
    href: `/bots/${b.slug}`,
    title: title.length > 65 ? `${b.name} — Grok Bot Explained` : title,
    description: b.summary.length > 160 ? `${b.summary.slice(0, 157).replace(/\s+\S*$/, "")}…` : b.summary,
    ogTitle: b.name,
    ogDescription: `A Grok Bot Marketplace Bot by ${b.creator}.`,
    ogImageHref: "/bots",
    modifiedAt: b.listingUpdatedAt.slice(0, 10),
  });
}

function appHref(a: BotApp): { href: string; internal: boolean } | null {
  if (!a.ref) return null;
  if (a.ref.kind === "connector" && connector(a.ref.slug)) return { href: `/plugins/${a.ref.slug}`, internal: true };
  const p = PLUGINS.find((x) => x.slug === a.ref?.slug);
  return p ? { href: p.url, internal: false } : null;
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="!mt-14 scroll-mt-24 text-[clamp(1.5rem,2.5vw,1.875rem)]">
      {children}
    </h2>
  );
}

export default async function BotPage({ params }: Props) {
  const { slug } = await params;
  const b = bot(slug);
  if (!b) notFound();
  const oversight = suggestedOversight(b);
  const related = relatedBots(b);
  const href = `/bots/${b.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: `${b.name}, explained`,
      description: b.summary,
      url: absoluteUrl(href),
      dateModified: b.listingUpdatedAt,
      about: { "@type": "SoftwareApplication", name: b.name, applicationCategory: "BusinessApplication", url: b.url, author: { "@type": "Person", name: b.creator } },
    },
    breadcrumbs([
      { name: "Bots", href: "/bots" },
      { name: b.name, href },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <header className="pb-10 pt-10 md:pb-14 md:pt-16">
        <Container>
          <p className="eyebrow text-muted">
            <Link href="/bots" className="no-underline hover:underline">Bot directory</Link> / {b.categories.join(" · ")}
          </p>
          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
            <BotAvatar shape={b.avatar.shape} color={b.avatar.color} size={112} />
            <div className="min-w-0">
              <h1 className="internal-page-title">{b.name}</h1>
              <p className="mt-3 font-display text-[15px] text-muted">
                By {b.creator}
                {b.handle ? ` (@${b.handle})` : ""}
                {b.fromGrokBotTeam ? " · Listed under “From Grok Bot Team”" : ""} · Listing updated {formatDate(b.listingUpdatedAt)}
              </p>
            </div>
          </div>
          <p className="container-read mt-6 text-lede font-light">{b.summary}</p>
          <div className="mt-7 flex flex-wrap gap-4">
            <a href={b.addHref} target="_blank" rel="noopener" className="pill pill-solid no-underline">
              Add to Grok Bot <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a href={b.url} target="_blank" rel="noopener" className="pill no-underline">
              Official listing <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
          <p className="mt-4 font-display text-[13px] text-muted">
            Avatar redrawn from the listing&rsquo;s shape ({b.avatar.shape}) and colour ({b.avatar.color}); the official image may differ.
          </p>
        </Container>
      </header>
      <main id="main" className="border-t border-rule pb-24 pt-4 md:pb-32">
        <Container>
          <ReadingContainer className="prose-flow text-body">
            <aside aria-labelledby="before-title" className="mt-10 border border-ink p-5 font-display">
              <p className="eyebrow text-muted">This guide&rsquo;s suggestion</p>
              <h2 id="before-title" className="mt-1 text-[20px]">Before you add it: {OVERSIGHT_TEXT[oversight.level].toLowerCase()}</h2>
              <p className="mt-2 text-[15.5px] leading-[1.55] text-muted">{oversight.reason}</p>
              <p className="mt-2 text-[15.5px] leading-[1.55] text-muted">
                Adding a template copies its setup into a new Bot of your own. Check which of your apps it asks to connect,
                and read <Link href="/security">how approvals work</Link>.
              </p>
            </aside>

            {b.knows.length > 0 ? (
              <>
                <H2 id="knows">What it knows</H2>
                <dl className="space-y-4">
                  {b.knows.map((k) => (
                    <div key={k.label}>
                      <dt className="font-display font-semibold">{k.label}</dt>
                      <dd className="mt-1 text-muted">{k.text}</dd>
                    </div>
                  ))}
                </dl>
              </>
            ) : null}

            {b.playbooks.length > 0 ? (
              <>
                <H2 id="playbooks">Playbooks ({b.playbooks.length})</H2>
                <p className="text-muted">The listing calls these skills: instructions it follows for a kind of request.</p>
                <ul className="list-none space-y-3 p-0">
                  {b.playbooks.map((p) => (
                    <li key={p.name} className="border-t border-rule pt-3">
                      <p className="font-display font-semibold">{p.name}</p>
                      <p className="mt-1 text-[16px] text-muted">{p.description}</p>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            {b.routines.length > 0 ? (
              <>
                <H2 id="routines">Routines ({b.routines.length})</H2>
                <p className="text-muted">Jobs it can run on its own. See <Link href="/routines">routine recipes</Link> for how triggers work.</p>
                <ul className="list-none space-y-3 p-0">
                  {b.routines.map((r) => (
                    <li key={r.name} className="border-t border-rule pt-3">
                      <p className="font-display font-semibold">
                        {r.name}
                        {r.disabledByDefault ? <span className="ml-2 rounded-sm border border-rule px-1.5 py-0.5 text-[12px] font-semibold text-muted">Off until you turn it on</span> : null}
                      </p>
                      <p className="mt-1 text-[16px] text-muted">{r.description}</p>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            {b.apps.length > 0 ? (
              <>
                <H2 id="apps">Apps it connects to ({b.apps.length})</H2>
                <ul className="list-none space-y-3 p-0">
                  {b.apps.map((a) => {
                    const link = appHref(a);
                    return (
                      <li key={a.name} className="border-t border-rule pt-3">
                        <p className="font-display font-semibold">
                          {link ? (
                            link.internal ? (
                              <Link href={link.href}>{a.name}</Link>
                            ) : (
                              <a href={link.href} target="_blank" rel="noopener">{a.name} <span aria-hidden="true">↗</span></a>
                            )
                          ) : (
                            a.name
                          )}
                          {a.optional ? <span className="ml-2 text-[13px] font-normal text-muted">optional</span> : null}
                        </p>
                        {a.description ? <p className="mt-1 text-[16px] text-muted">{a.description}</p> : null}
                      </li>
                    );
                  })}
                </ul>
              </>
            ) : null}

            {related.length > 0 ? (
              <>
                <H2 id="related">Similar Bots</H2>
                <ul className="list-none space-y-3 p-0">
                  {related.map((r) => (
                    <li key={r.slug} className="flex items-center gap-3 border-t border-rule pt-3">
                      <BotAvatar shape={r.avatar.shape} color={r.avatar.color} size={36} />
                      <div className="min-w-0">
                        <Link href={`/bots/${r.slug}`} className="font-display font-semibold">{r.name}</Link>
                        <p className="text-[15px] text-muted">{r.categories.join(" · ")}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <SourceList sources={[{ label: `${b.name} on the Grok Bot Marketplace`, href: b.url }]} title="Source" />
            <RelatedLinks
              links={[
                { label: "All Bots", href: "/bots" },
                { label: "Templates & the Marketplace", href: "/templates" },
                { label: "Plugins & connectors", href: "/plugins" },
              ]}
            />
          </ReadingContainer>
        </Container>
      </main>
    </>
  );
}
