import type { Metadata } from "next";
import Link from "next/link";
import { ReleaseEntry } from "@/components/changelog/ReleaseEntry";
import { DomFilter } from "@/components/directory/DomFilter";
import { Container } from "@/components/layout/Container";
import { ContentHeader } from "@/components/layout/ContentHeader";
import { breadcrumbs } from "@/components/reference/ReferencePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { formatDate, latestRelease, PLATFORM_LABELS, RELEASES, RELEASES_DATASET, type ReleasePlatform } from "@/lib/content/generated";
import { pageMetadata } from "@/lib/site";

const HREF = "/changelog";
export const metadata: Metadata = pageMetadata(HREF);

const PLATFORMS: ReleasePlatform[] = ["desktop", "iphone", "android"];

export default function Page() {
  const options = [
    { value: "all", label: "All platforms", count: RELEASES.length },
    ...PLATFORMS.map((p) => ({ value: p, label: PLATFORM_LABELS[p], count: RELEASES.filter((r) => r.platform === p).length })),
  ];
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Changelog", href: HREF }])} />
      <ContentHeader eyebrow="Changelog" title="Every Grok Bot release" wideTitle>
        <p>
          {RELEASES.length} release notes for the desktop, iPhone and Android apps, imported from the{" "}
          <a href={RELEASES_DATASET.source.url} target="_blank" rel="noopener">
            official changelog
          </a>
          ; last checked {formatDate(RELEASES_DATASET.checkedAt)}. Newest first. For the bigger picture, see <Link href="/whats-new">what&rsquo;s new</Link>.
        </p>
        <ul className="mt-5 flex list-none flex-wrap gap-x-6 gap-y-1 p-0 font-display text-[14.5px]">
          {PLATFORMS.map((p) => {
            const r = latestRelease(p);
            return r ? (
              <li key={p}>
                Latest {PLATFORM_LABELS[p]}: <a href={`#${r.id}`}>{r.version}</a> <span className="text-muted">({formatDate(r.date)})</span>
              </li>
            ) : null;
          })}
        </ul>
      </ContentHeader>
      <main id="main" className="pb-24 pt-2 md:pb-32">
        <Container>
          <h2 className="visually-hidden">Release notes</h2>
          <div className="container-read">
            <DomFilter placeholder="Search release notes…" options={options} filterLabel="Platform" noun={["release", "releases"]}>
              <div className="mt-6">
                {RELEASES.map((r, i) => (
                  <ReleaseEntry key={r.id} release={r} open={i < 3} />
                ))}
              </div>
            </DomFilter>
          </div>
        </Container>
      </main>
    </>
  );
}
