import Link from "next/link";
import { BlockList } from "@/components/blog/BlogArticle";
import { ContentHeader } from "@/components/layout/ContentHeader";
import { Container } from "@/components/layout/Container";
import { ReadingContainer } from "@/components/layout/ReadingContainer";
import { JsonLd } from "@/components/seo/JsonLd";
import { formatDate } from "@/lib/content/generated";
import type { ReferenceDoc, SourceLink } from "@/lib/content/types";
import { absoluteUrl } from "@/lib/site";

export function breadcrumbs(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", href: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.href),
    })),
  };
}

/** Official sources for a page, each opening in a new tab. */
export function SourceList({ sources, title = "Sources" }: { sources: SourceLink[]; title?: string }) {
  if (sources.length === 0) return null;
  return (
    <div className="mt-12 border-t border-ink pt-6">
      <h2 className="eyebrow text-muted">{title}</h2>
      <ul className="mt-3 list-none space-y-2 p-0 font-display text-[15px]">
        {sources.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noopener" className="no-underline hover:underline">
              {s.label}
              <span aria-hidden="true" className="ml-1.5 text-muted">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function RelatedLinks({ links, label = "Related pages" }: { links: SourceLink[]; label?: string }) {
  if (links.length === 0) return null;
  return (
    <nav aria-label={label} className="mt-10 border-t border-rule pt-6">
      <ul className="flex list-none flex-wrap gap-x-5 gap-y-2 p-0">
        {links.map((r) => (
          <li key={r.href}>
            <Link href={r.href} className="font-display text-[15px] font-semibold no-underline hover:underline">
              {r.label} →
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** A long-form reference page: contents, sections, sources and related links. */
export function ReferencePage({ doc }: { doc: ReferenceDoc }) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: doc.title,
      description: doc.description,
      dateModified: doc.checkedAt,
      url: absoluteUrl(doc.href),
      citation: doc.sources.map((s) => s.href),
    },
    breadcrumbs([{ name: doc.eyebrow, href: doc.href }]),
  ];
  return (
    <>
      <JsonLd data={jsonLd} />
      <ContentHeader eyebrow={doc.eyebrow} title={doc.title} wideTitle>
        <p>{doc.intro}</p>
        <p className="mt-4 font-display text-[14px] text-muted">
          Checked against official sources on {formatDate(doc.checkedAt, { day: "numeric", month: "long", year: "numeric" })}.
        </p>
      </ContentHeader>
      <main id="main" className="border-t border-rule pb-24 pt-10 md:pb-32">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
              <p className="eyebrow text-muted">On this page</p>
              <ol className="mt-3 list-none space-y-2 p-0 font-display text-[14.5px]">
                {doc.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="no-underline hover:underline">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="min-w-0">
              {doc.sections.map((s) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="mb-14 scroll-mt-24">
                  <ReadingContainer className="prose-flow text-body !mx-0">
                    <h2 id={`${s.id}-title`} className="text-[clamp(1.5rem,2.5vw,1.875rem)]">
                      {s.title}
                    </h2>
                    <BlockList blocks={s.blocks} />
                  </ReadingContainer>
                </section>
              ))}
              <ReadingContainer className="!mx-0">
                <SourceList sources={doc.sources} />
                <RelatedLinks links={doc.related ?? []} />
              </ReadingContainer>
            </div>
          </div>
        </Container>
      </main>
    </>
  );
}
