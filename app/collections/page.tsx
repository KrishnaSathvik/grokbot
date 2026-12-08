import type { Metadata } from "next";
import Link from "next/link";
import { BotAvatar } from "@/components/directory/BotAvatar";
import { Container } from "@/components/layout/Container";
import { ContentHeader } from "@/components/layout/ContentHeader";
import { breadcrumbs } from "@/components/reference/ReferencePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { COLLECTIONS } from "@/data/collections";
import { resolveCollectionItem } from "@/lib/content/collections";
import { pageMetadata } from "@/lib/site";

const HREF = "/collections";
export const metadata: Metadata = pageMetadata(HREF);

const KIND_LABEL = { bot: "Marketplace Bot", recipe: "Recipe", plugin: "Connector", job: "Job", page: "Guide" } as const;

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Collections", href: HREF }])} />
      <ContentHeader eyebrow="Collections" title="Starter collections" wideTitle>
        <p>
          Hand-picked sets of Marketplace Bots, recipes, connectors and guides for common goals. The picks are this
          guide&rsquo;s own; each item links to its full page. Start with the first item in a set, not all of them at once.
        </p>
        <nav aria-label="Collections" className="mt-5 flex flex-wrap gap-x-5 gap-y-1 font-display text-[15px] font-semibold">
          {COLLECTIONS.map((c) => <a key={c.slug} href={`#${c.slug}`}>{c.title}</a>)}
        </nav>
      </ContentHeader>
      <main id="main" className="border-t border-rule pb-24 pt-10 md:pb-32">
        <Container>
          <div className="grid grid-cols-1 gap-x-10 gap-y-14 lg:grid-cols-2">
            {COLLECTIONS.map((c) => (
              <section key={c.slug} id={c.slug} aria-labelledby={`${c.slug}-title`} className="border-t border-ink pt-6">
                <p className="eyebrow text-muted">For {c.audience.charAt(0).toLowerCase() + c.audience.slice(1)}</p>
                <h2 id={`${c.slug}-title`} className="mt-1.5 text-[clamp(1.5rem,2.5vw,1.875rem)]">{c.title}</h2>
                <p className="mt-2 text-muted">{c.summary}</p>
                <ol className="mt-5 list-none space-y-0 p-0 font-display">
                  {c.items.map((it, i) => {
                    const r = resolveCollectionItem(it);
                    return (
                      <li key={`${it.kind}-${it.ref}`} className="flex items-start gap-3 border-t border-rule py-3">
                        <span className="w-6 shrink-0 pt-0.5 text-[13px] font-extrabold text-muted">{String(i + 1).padStart(2, "0")}</span>
                        {r.avatar ? <BotAvatar shape={r.avatar.shape} color={r.avatar.color} size={28} /> : null}
                        <div className="min-w-0">
                          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">{KIND_LABEL[it.kind]}</p>
                          <Link href={r.href} className="text-[16.5px] font-semibold">{r.title}</Link>
                          <p className="text-[15px] text-muted">{it.note}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))}
          </div>
        </Container>
      </main>
    </>
  );
}
