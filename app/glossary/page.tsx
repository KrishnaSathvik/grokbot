import type { Metadata } from "next";
import Link from "next/link";
import { DomFilter } from "@/components/directory/DomFilter";
import { Container } from "@/components/layout/Container";
import { ContentHeader } from "@/components/layout/ContentHeader";
import { breadcrumbs } from "@/components/reference/ReferencePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { GLOSSARY } from "@/data/glossary";
import { absoluteUrl, pageMetadata } from "@/lib/site";

const HREF = "/glossary";
export const metadata: Metadata = pageMetadata(HREF);

const PAGE_LABELS: Record<string, string> = {
  "/features": "Features", "/pricing": "Pricing", "/trust-and-cost": "Trust & cost", "/security": "Security",
  "/routines": "Routines", "/skills": "Skills", "/team-bots": "Team Bots", "/pages": "Pages", "/templates": "Templates",
  "/developers": "Developers", "/compare": "Compare", "/bots": "Bots", "/plugins": "Plugins", "/troubleshooting": "Troubleshooting",
  "/how-it-works": "How it works", "/getting-started": "Getting started", "/jobs": "Jobs", "/avatar-system": "Avatars",
  "/changelog": "Changelog", "/whats-new": "What’s new",
};

function letterOf(term: string) {
  const c = term.replace(/^[^a-z0-9]+/i, "").charAt(0).toUpperCase();
  return /[A-Z]/.test(c) ? c : "#";
}

const sortKey = (term: string) => term.replace(/^[^a-z0-9]+/i, "").toLowerCase();
const TERMS = [...GLOSSARY].sort((a, b) => sortKey(a.term).localeCompare(sortKey(b.term)));

export default function Page() {
  const letters = [...new Set(TERMS.map((t) => letterOf(t.term)))];
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      name: "Grok Bot glossary",
      url: absoluteUrl(HREF),
      hasDefinedTerm: GLOSSARY.map((t) => ({ "@type": "DefinedTerm", name: t.term, description: t.definition, url: absoluteUrl(`${HREF}#${t.slug}`) })),
    },
    breadcrumbs([{ name: "Glossary", href: HREF }]),
  ];
  return (
    <>
      <JsonLd data={jsonLd} />
      <ContentHeader eyebrow="Glossary" title="Grok Bot terms, defined" wideTitle>
        <p>
          {GLOSSARY.length} terms you meet in Grok Bot, each in a sentence or two.
        </p>
        <nav aria-label="Jump to letter" className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-display text-[15px] font-semibold">
          {letters.map((l) => <a key={l} href={`#letter-${l}`} className="no-underline hover:underline">{l}</a>)}
        </nav>
      </ContentHeader>
      <main id="main" className="pb-24 pt-2 md:pb-32">
        <Container>
          <h2 className="visually-hidden">Terms</h2>
          <div className="container-read">
            <DomFilter placeholder="Search terms…" noun={["term", "terms"]}>
              {letters.map((l) => (
                <section key={l} id={`letter-${l}`} data-filter-group aria-label={l} className="mt-8">
                  <p aria-hidden="true" className="font-display text-[28px] font-extrabold">{l}</p>
                  <dl>
                    {TERMS.filter((t) => letterOf(t.term) === l).map((t) => (
                      <div key={t.slug} id={t.slug} data-filter-item data-filter-text={`${t.term} ${(t.aliases ?? []).join(" ")} ${t.definition}`.toLowerCase()} className="scroll-mt-32 border-t border-rule py-4">
                        <dt className="font-display text-[18px] font-semibold">
                          {t.term}
                          {t.aliases?.length ? <span className="ml-2 text-[14px] font-normal text-muted">also: {t.aliases.join(", ")}</span> : null}
                        </dt>
                        <dd className="mt-1.5 text-[16.5px] leading-[1.55]">
                          {t.definition}
                          <span className="mt-2 block font-display text-[14px] text-muted">
                            {t.source ? <a href={t.source.href} target="_blank" rel="noopener">{t.source.label}</a> : null}
                            {(t.seeAlso ?? []).map((h) => (
                              <span key={h}> · <Link href={h}>{PAGE_LABELS[h] ?? h}</Link></span>
                            ))}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </DomFilter>
          </div>
        </Container>
      </main>
    </>
  );
}
