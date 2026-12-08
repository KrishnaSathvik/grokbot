import Link from "next/link";
import { DomFilter } from "@/components/directory/DomFilter";
import { Container } from "@/components/layout/Container";
import { ContentHeader } from "@/components/layout/ContentHeader";
import { breadcrumbs } from "@/components/reference/ReferencePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { CopyPrompt } from "@/components/ui/CopyPrompt";
import { RECIPES } from "@/data/recipes";
import { OVERSIGHT_TEXT } from "@/lib/content/oversight";
import type { Recipe, RecipeKind } from "@/lib/content/types";

const TRIGGER_LABEL = { schedule: "Schedule", event: "App event", watch: "Watch", manual: "Manual" } as const;

function List({ title, items, muted }: { title: string; items: string[]; muted?: boolean }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h4 className="eyebrow text-muted">{title}</h4>
      <ul className={`mt-1.5 list-disc space-y-1 pl-5 text-[15px] leading-[1.5] ${muted ? "text-muted" : ""}`}>
        {items.map((i) => <li key={i}>{i}</li>)}
      </ul>
    </div>
  );
}

function RecipeCard({ r }: { r: Recipe }) {
  const text = [r.title, r.area, r.summary, r.prompt, ...r.tools, r.trigger?.detail ?? ""].join(" ").toLowerCase();
  return (
    <article id={r.slug} data-filter-item data-filter-text={text} data-filter-tag={r.area.toLowerCase().replace(/\s+/g, "-")} className="scroll-mt-32 border-t border-ink py-8">
      <p className="eyebrow text-muted">
        {r.area}
        {r.trigger ? ` · ${TRIGGER_LABEL[r.trigger.kind]}` : ""}
      </p>
      <h3 className="mt-1.5 text-[clamp(1.375rem,2.2vw,1.625rem)] leading-tight">{r.title}</h3>
      <p className="mt-2 text-[17px] leading-[1.5]">{r.summary}</p>
      {r.trigger ? (
        <p className="mt-3 font-display text-[15px]">
          <span className="font-semibold">Runs:</span> {r.trigger.detail}
        </p>
      ) : null}
      <div className="mt-4 rounded-sm border border-rule bg-wash p-4">
        <p className="whitespace-pre-line font-display text-[15.5px] leading-[1.55]">{r.prompt}</p>
        <div className="mt-4">
          <CopyPrompt text={r.prompt} label={`Copy the “${r.title}” prompt`} />
        </div>
      </div>
      <details className="mt-4 font-display">
        <summary className="cursor-pointer text-[15px] font-semibold">What it needs, returns and must ask about</summary>
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <List title="Before you start" items={r.prerequisites} />
          <List title="Apps" items={r.tools.length ? r.tools : ["None: public web only"]} />
          <List title="You get" items={r.outputs} />
          <List title="Allowed to" items={r.permissions} muted />
          <List title="Asks you first" items={r.approvals.length ? r.approvals : ["Nothing: it only reads and reports"]} muted />
          <div>
            <h4 className="eyebrow text-muted">If something fails</h4>
            <p className="mt-1.5 text-[15px] leading-[1.5] text-muted">{r.onFailure}</p>
          </div>
        </div>
        <p className="mt-5 text-[14px] text-muted">
          This guide&rsquo;s suggested oversight: <span className="font-semibold text-ink">{OVERSIGHT_TEXT[r.oversight]}</span>.
        </p>
      </details>
    </article>
  );
}

const COPY: Record<RecipeKind, { eyebrow: string; title: string; intro: React.ReactNode; other: { href: string; label: string } }> = {
  skill: {
    eyebrow: "Skill recipes",
    title: "Skills you can copy",
    intro: (
      <>
        A skill is a set of instructions your Bot follows whenever you ask for that kind of work. Paste one of these into
        your Bot&rsquo;s chat and ask it to save it as a skill, then adjust the details. Wording is this guide&rsquo;s own;
        product behaviour follows the <a href="https://docs.grok.com/grok-bot/skills-routines-and-automations" target="_blank" rel="noopener">official skills docs</a>.
      </>
    ),
    other: { href: "/routines", label: "Routine recipes" },
  },
  routine: {
    eyebrow: "Routine recipes",
    title: "Routines you can copy",
    intro: (
      <>
        A routine is a job your Bot runs on its own: on a schedule, when something happens in a connected app, or when a
        watched page or app changes. Paste one of these into your Bot&rsquo;s chat to set it up. Triggers follow the{" "}
        <a href="https://docs.grok.com/grok-bot/routine-triggers" target="_blank" rel="noopener">official routines docs</a>; web page
        watches share a limit across all your routines, so check it before adding several.
      </>
    ),
    other: { href: "/skills", label: "Skill recipes" },
  },
};

export function RecipePage({ kind, href }: { kind: RecipeKind; href: string }) {
  const recipes = RECIPES.filter((r) => r.kind === kind);
  const areas = [...new Set(recipes.map((r) => r.area))];
  const copy = COPY[kind];
  const options = [
    { value: "all", label: "All", count: recipes.length },
    ...areas.map((a) => ({ value: a.toLowerCase().replace(/\s+/g, "-"), label: a, count: recipes.filter((r) => r.area === a).length })),
  ];
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: copy.title,
            itemListElement: recipes.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.title })),
          },
          breadcrumbs([{ name: copy.eyebrow, href }]),
        ]}
      />
      <ContentHeader eyebrow={copy.eyebrow} title={`${recipes.length} ${copy.title.toLowerCase()}`} wideTitle>
        <p>{copy.intro}</p>
        <p className="mt-4 font-display text-[14px] text-muted">
          Each recipe lists the apps it needs, what it returns, and the actions that should wait for your yes. See also{" "}
          <Link href={copy.other.href}>{copy.other.label}</Link> and <Link href="/collections">starter collections</Link>.
        </p>
      </ContentHeader>
      <main id="main" className="pb-24 pt-2 md:pb-32">
        <Container>
          <h2 className="visually-hidden">{copy.title}</h2>
          <DomFilter placeholder={`Search ${kind === "skill" ? "skills" : "routines"}…`} options={options} filterLabel="Area" noun={["recipe", "recipes"]}>
            <div className="container-read mt-6">
              {recipes.map((r) => <RecipeCard key={r.slug} r={r} />)}
            </div>
          </DomFilter>
        </Container>
      </main>
    </>
  );
}
