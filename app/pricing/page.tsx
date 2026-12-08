import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ContentHeader } from "@/components/layout/ContentHeader";
import { ReadingContainer } from "@/components/layout/ReadingContainer";
import { breadcrumbs, RelatedLinks, SourceList } from "@/components/reference/ReferencePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { CostExplainer } from "@/components/trust/CostExplainer";
import { pageMetadata } from "@/lib/site";

const HREF = "/pricing";
export const metadata: Metadata = pageMetadata(HREF);

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Pricing", href: HREF }])} />
      <ContentHeader eyebrow="Pricing" title="What Grok Bot costs" wideTitle>
        <p>
          Grok Bot isn&rsquo;t sold on its own. It comes with The X Subscription from Premium up, and draws on a weekly
          usage pool it shares with Grok and Grok Build.
        </p>
      </ContentHeader>
      <main id="main">
        <CostExplainer />
        <section aria-labelledby="pool-title" className="section-pad border-t border-rule">
          <Container>
            <ReadingContainer className="prose-flow text-body">
              <h2 id="pool-title" className="visually-hidden">Sources and related pages</h2>
              <SourceList
                sources={[
                  { label: "Grok pricing", href: "https://grok.com/pricing" },
                  { label: "X Subscription usage limits", href: "https://docs.grok.com/x-subscription/usage-limits" },
                  { label: "Introducing The X Subscription", href: "https://grok.com/news/x-subscription" },
                ]}
              />
              <RelatedLinks
                links={[
                  { label: "Usage limits and how to stretch them", href: "/blog/grok-bot-usage-limits-cost-optimization" },
                  { label: "Pricing and The X Subscription, explained", href: "/blog/grok-bot-pricing-x-subscription" },
                  { label: "Trust & cost", href: "/trust-and-cost" },
                ]}
              />
            </ReadingContainer>
          </Container>
        </section>
      </main>
    </>
  );
}
