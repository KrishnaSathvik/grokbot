import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ContentHeader } from "@/components/layout/ContentHeader";
import { breadcrumbs } from "@/components/reference/ReferencePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { BOT_NEWS, formatDate, latestRelease, NEWS_DATASET, PLATFORM_LABELS, type ReleasePlatform } from "@/lib/content/generated";
import { absoluteUrl, pageMetadata } from "@/lib/site";

const HREF = "/whats-new";
export const metadata: Metadata = pageMetadata(HREF);

const PLATFORMS: ReleasePlatform[] = ["desktop", "iphone", "android"];

export default function Page() {
  const news = BOT_NEWS.slice(0, 30);
  const byMonth = new Map<string, typeof news>();
  for (const n of news) {
    const key = formatDate(n.date, { month: "long", year: "numeric" });
    byMonth.set(key, [...(byMonth.get(key) ?? []), n]);
  }
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Grok Bot announcements",
      itemListElement: news.map((n, i) => ({ "@type": "ListItem", position: i + 1, name: n.title, url: n.url })),
    },
    breadcrumbs([{ name: "What’s new", href: HREF }]),
  ];
  return (
    <>
      <JsonLd data={jsonLd} />
      <ContentHeader eyebrow="What’s new" title="What’s new in Grok Bot" wideTitle>
        <p>
          The official announcements that changed what Grok Bot does or how you get it, newest first, with the latest app
          release for each platform. Every item links to the original. For the full release notes, see the{" "}
          <Link href="/changelog">changelog</Link>; for a guided recap, read{" "}
          <Link href="/blog/grok-bot-1-0-whats-new">everything new in Grok Bot 1.0</Link>.
        </p>
      </ContentHeader>
      <main id="main" className="border-t border-rule pb-24 pt-10 md:pb-32">
        <Container>
          <section aria-labelledby="latest-title">
            <h2 id="latest-title" className="eyebrow text-muted">Latest app releases</h2>
            <ul className="mt-4 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
              {PLATFORMS.map((p) => {
                const r = latestRelease(p);
                if (!r) return null;
                return (
                  <li key={p} className="border border-rule p-5 font-display">
                    <p className="eyebrow text-muted">
                      {PLATFORM_LABELS[p]} {r.version} · {formatDate(r.date)}
                    </p>
                    <p className="mt-2 text-[18px] font-semibold leading-tight">{r.title}</p>
                    <p className="mt-3 text-[14.5px]">
                      <Link href={`/changelog#${r.id}`}>Read the notes →</Link>
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>
          <section aria-labelledby="news-title" className="mt-16">
            <h2 id="news-title" className="text-[clamp(1.5rem,2.5vw,1.875rem)]">Announcements</h2>
            {[...byMonth.entries()].map(([month, items]) => (
              <div key={month} className="mt-8">
                <h3 className="eyebrow text-[13px] font-extrabold text-muted">{month}</h3>
                <ul className="container-read mt-3 list-none p-0">
                  {items.map((n) => (
                    <li key={n.slug} className="border-t border-rule py-4">
                      <p className="font-display text-[13px] text-muted">
                        <time dateTime={n.date}>{formatDate(n.date, { day: "numeric", month: "long" })}</time>
                        {n.product !== "bot" ? " · Platform news" : ""}
                      </p>
                      <h4 className="mt-1 text-[19px] leading-tight">
                        <a href={n.url} target="_blank" rel="noopener" className="no-underline hover:underline">
                          {n.title} <span aria-hidden="true" className="text-[0.8em] text-muted">↗</span>
                          <span className="visually-hidden"> (opens in a new tab)</span>
                        </a>
                      </h4>
                      <p className="mt-1.5 text-[16px] leading-[1.5] text-muted">{n.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="mt-10 font-display text-[14px] text-muted">
              Imported from <a href="https://grok.com/news">grok.com/news</a>; last checked {formatDate(NEWS_DATASET.checkedAt)}. Also available as{" "}
              <a href={absoluteUrl("/rss.xml")}>RSS</a>.
            </p>
          </section>
        </Container>
      </main>
    </>
  );
}
