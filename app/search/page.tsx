import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { ContentHeader } from "@/components/layout/ContentHeader";
import { SiteSearch } from "@/components/search/SiteSearch";
import { pageMetadata } from "@/lib/site";

const HREF = "/search";
export const metadata: Metadata = { ...pageMetadata(HREF), robots: { index: false, follow: true } };

export default function Page() {
  return (
    <>
      <ContentHeader eyebrow="Search" title="Search the guide" />
      <main id="main" className="pb-24 md:pb-32">
        <Container>
          <h2 className="visually-hidden">Results</h2>
          <Suspense fallback={<p className="font-display text-muted">Loading search…</p>}>
            <SiteSearch />
          </Suspense>
        </Container>
      </main>
    </>
  );
}
