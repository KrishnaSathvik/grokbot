import type { Metadata } from "next";
import { AvatarStudio } from "@/components/avatar/AvatarStudio";
import { HeroAvatar } from "@/components/avatar/HeroAvatar";
import { Moods } from "@/components/avatar/Moods";
import { StateExplorer } from "@/components/avatar/StateExplorer";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { SectionHead } from "@/components/layout/SectionHead";
import { SectionNav } from "@/components/layout/SectionNav";
import { EXPORTED_STATES } from "@/data/avatar-assets";
import { ALL_SHAPES, COLORS, EXPRESSIONS } from "@/lib/avatar";
import { pageMetadata } from "@/lib/site";

const HREF = "/avatar-system";
export const metadata: Metadata = pageMetadata(HREF);

const FACTS = [
  { n: ALL_SHAPES.length, label: "Shapes", href: "#shapes" },
  { n: COLORS.length, label: "Colours", href: "#colours" },
  { n: EXPRESSIONS.length, label: "Expressions", href: "#expressions" },
  { n: EXPORTED_STATES.length, label: "Animations", href: "#states" },
];

export default function Page() {
  return (
    <>
      <PageHeader
        href={HREF}
        title={
          <>
            One character.
            <br />
            Hundreds of combinations.
          </>
        }
        aside={<HeroAvatar />}
      >
        <p>
          Every helper gets a face: one simple shape, two eyes. Pick a body, an expression and a colour, and the product
          animates it through what the helper is doing. Try your own below.
        </p>
        <ul className="mt-8 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-4">
          {FACTS.map((f) => (
            <li key={f.label}>
              <a
                href={f.href}
                className="arrow-link row-link flex flex-col border border-rule px-4 py-3 font-display no-underline hover:border-ink"
              >
                <span className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-none tracking-tight">{f.n}</span>
                <span className="mt-1.5 text-[13px] font-semibold text-muted">
                  {f.label}{" "}
                  <span className="arrow" aria-hidden="true">
                    ↓
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </PageHeader>
      <SectionNav
        items={[
          { id: "studio", label: "Studio" },
          { id: "states", label: "Animations" },
          { id: "moods", label: "Status" },
          { id: "engine", label: "Keep one" },
        ]}
      />
      <main id="main">
        <Section id="studio" labelledBy="studio-title">
          <Container>
            <p className="eyebrow text-muted">Studio</p>
            <h2 id="studio-title" className="mt-3 max-w-[16ch] text-section">
              Make your own
            </h2>
            <p className="container-read mt-5">
              Pick a shape, an expression and a colour. The character keeps up.
            </p>
            <div className="mt-10">
              <AvatarStudio />
            </div>
          </Container>
        </Section>

        <Section id="states" tone="wash">
          <SectionHead id="states" label="Motion" title={`${EXPORTED_STATES.length} animation states`}>
            <p className="container-read mt-5">
              Pick one to see it in red or cream.
            </p>
            <div className="mt-10">
              <StateExplorer />
            </div>
          </SectionHead>
        </Section>

        <Section id="moods">
          <SectionHead id="moods" label="How you read them" title="How states communicate status">
            <Moods />
          </SectionHead>
        </Section>

        <Section id="engine" tone="wash">
          <SectionHead id="engine" label="Keep one" title="Download your avatar">
            <p className="mt-5 max-w-[64ch] text-[16.5px] leading-[1.6] text-muted">
              Use the PNG or SVG buttons in the studio above. To play every animation, try the community-made{" "}
              <a href="https://grokbots.ai/studio" target="_blank" rel="noopener">
                grokbots.ai/studio
              </a>
              .
            </p>
          </SectionHead>
        </Section>
        <RelatedPosts
          title="Further reading"
          slugs={["grok-bot-github-projects", "real-grok-bot-projects"]}
        />
      </main>
    </>
  );
}
