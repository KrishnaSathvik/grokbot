import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ContentHeader } from "@/components/layout/ContentHeader";
import { breadcrumbs } from "@/components/reference/ReferencePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { FEATURE_GROUPS, FEATURES } from "@/data/features";
import { pageMetadata } from "@/lib/site";

const HREF = "/features";
export const metadata: Metadata = pageMetadata(HREF);

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Features", href: HREF }])} />
      <ContentHeader eyebrow="Features" title="Everything a Grok Bot can do" wideTitle>
        <p>
          {FEATURES.length} features in plain English: what each one is, how it works, what you can do with it, and the
          limits the official docs state. Each entry links to the page it is based on. Checked December 8, 2026.
        </p>
      </ContentHeader>
      <main id="main" className="border-t border-rule pb-24 pt-10 md:pb-32">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="Feature groups" className="lg:sticky lg:top-24 lg:self-start">
              <p className="eyebrow text-muted">On this page</p>
              <ol className="mt-3 list-none space-y-3 p-0 font-display text-[14.5px]">
                {FEATURE_GROUPS.map((g) => (
                  <li key={g.id}>
                    <a href={`#${g.id}`} className="font-semibold no-underline hover:underline">{g.title}</a>
                    <ul className="mt-1.5 list-none space-y-1 p-0 text-[14px]">
                      {FEATURES.filter((f) => f.group === g.id).map((f) => (
                        <li key={f.slug}>
                          <a href={`#${f.slug}`} className="text-muted no-underline hover:underline">{f.name}</a>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="min-w-0">
              {FEATURE_GROUPS.map((g) => (
                <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="mb-16">
                  <h2 id={`${g.id}-title`} className="text-[clamp(1.75rem,3vw,2.25rem)]">{g.title}</h2>
                  <p className="mt-2 max-w-[60ch] text-muted">{g.blurb}</p>
                  {FEATURES.filter((f) => f.group === g.id).map((f) => (
                    <article key={f.slug} id={f.slug} data-anchor className="container-read mt-10 border-t border-ink pt-6">
                      <h3 className="text-[clamp(1.375rem,2.2vw,1.625rem)]">{f.name}</h3>
                      <p className="mt-2 font-display text-[17px] font-semibold leading-snug">{f.summary}</p>
                      <div className="prose-flow mt-4 text-body">
                        {f.body.map((p, i) => <p key={i}>{p}</p>)}
                      </div>
                      <div className="mt-6 grid grid-cols-1 gap-6 font-display sm:grid-cols-2">
                        <div>
                          <h4 className="eyebrow text-muted">What you can do</h4>
                          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-[1.5]">
                            {f.points.map((p) => <li key={p}>{p}</li>)}
                          </ul>
                        </div>
                        <div>
                          <h4 className="eyebrow text-muted">Limits</h4>
                          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-[1.5] text-muted">
                            {f.limits.map((p) => <li key={p}>{p}</li>)}
                          </ul>
                        </div>
                      </div>
                      <p className="mt-5 font-display text-[14px] text-muted">
                        Source:{" "}
                        {f.sources.map((s, i) => (
                          <span key={s.href}>
                            {i > 0 ? " · " : ""}
                            <a href={s.href} target="_blank" rel="noopener">{s.label}</a>
                          </span>
                        ))}
                        {f.related?.length ? (
                          <>
                            {" "}— More here:{" "}
                            {f.related.map((r, i) => (
                              <span key={r.href}>
                                {i > 0 ? " · " : ""}
                                <Link href={r.href}>{r.label}</Link>
                              </span>
                            ))}
                          </>
                        ) : null}
                      </p>
                    </article>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </Container>
      </main>
    </>
  );
}
