import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ContentHeader } from "@/components/layout/ContentHeader";
import { ReadingContainer } from "@/components/layout/ReadingContainer";
import { breadcrumbs } from "@/components/reference/ReferencePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/site";

const HREF = "/submit";
export const metadata: Metadata = pageMetadata(HREF);

const REPO = "https://github.com/KrishnaSathvik/grokbot";

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Submit", href: HREF }])} />
      <ContentHeader eyebrow="Submit" title="Send a project or a correction">
        <p>
          This guide is maintained in a public GitHub repository. Submissions and corrections are GitHub issues, so you can
          see what happens to them.
        </p>
      </ContentHeader>
      <main id="main" className="border-t border-rule pb-24 pt-10 md:pb-32">
        <Container>
          <ReadingContainer className="prose-flow text-body">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a href={`${REPO}/issues/new?template=submit-project.yml`} target="_blank" rel="noopener" className="block border border-ink p-5 font-display no-underline hover:bg-wash">
                <p className="eyebrow text-muted">For In the wild</p>
                <p className="mt-2 text-[19px] font-semibold">Submit a project ↗</p>
                <p className="mt-2 text-[15px] text-muted">A Bot, template, repository or write-up people can learn from.</p>
              </a>
              <a href={`${REPO}/issues/new?template=correction.yml`} target="_blank" rel="noopener" className="block border border-ink p-5 font-display no-underline hover:bg-wash">
                <p className="eyebrow text-muted">For any page</p>
                <p className="mt-2 text-[19px] font-semibold">Report a correction ↗</p>
                <p className="mt-2 text-[15px] text-muted">Something wrong, out of date or unclear, ideally with an official link.</p>
              </a>
            </div>
            <h2 className="!mt-12 text-[clamp(1.5rem,2.5vw,1.875rem)]">What gets listed</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>It&rsquo;s public: anyone can open the link without an account.</li>
              <li>It shows real work with Grok Bot, not a reposted announcement.</li>
              <li>Claims about results are labelled as the author&rsquo;s own unless an official source confirms them.</li>
              <li>It doesn&rsquo;t ask people for their credentials, payment or private data.</li>
            </ul>
            <h2 className="!mt-12 text-[clamp(1.5rem,2.5vw,1.875rem)]">How corrections are handled</h2>
            <p>
              Product facts on this guide come from official pages, listed on <Link href="/sources">Sources</Link>. A
              correction with an official link is checked against that page and fixed in the next update. Marketplace Bots,
              plugins, release notes and announcements are re-imported automatically every day, so those usually correct
              themselves.
            </p>
            <p className="text-muted">
              Please don&rsquo;t put email addresses, phone numbers or anything private in an issue: GitHub issues are public.
            </p>
          </ReadingContainer>
        </Container>
      </main>
    </>
  );
}
