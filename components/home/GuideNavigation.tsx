import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { guidePage } from "@/data/navigation";

const CARDS = [
  { href: "/how-it-works", blurb: "What it is, how it differs from Grok chat, and a morning with a helper from start to finish." },
  { href: "/jobs", blurb: "Practical work you could hand over, from inbox sorting to expenses, and how closely to watch each one." },
  { href: "/avatar-system", blurb: "Make your own helper face: pick a shape, an expression and a colour." },
  { href: "/getting-started", blurb: "Things to say on day one, how to pick a first job, and your first week stage by stage." },
];

const DISCOVERY = [
  {
    href: "/blog",
    label: "Blog",
    blurb: "Explainers, role guides and real team workflows.",
  },
  {
    href: "/in-the-wild",
    label: "In the wild",
    blurb: "Real projects and setups people have built with Grok Bot.",
  },
];

export function GuideNavigation() {
  return (
    <Section id="explore">
      <Container>
        <p className="eyebrow text-muted">Want to explore?</p>
        <h2 id="explore-title" className="mt-3 text-section">
          Where to next
        </h2>
        <ul className="mt-8 grid list-none grid-cols-1 gap-x-10 p-0 md:grid-cols-2">
          {CARDS.map((c) => {
            const p = guidePage(c.href);
            return (
              <li key={c.href} className="border-t border-ink">
                <Link
                  href={c.href}
                  className="arrow-link row-link -mx-4 grid min-h-full grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 px-4 py-7 no-underline md:py-8"
                >
                  <div>
                    <span className="mt-2 block font-display text-[clamp(1.625rem,3vw,2.25rem)] font-extrabold leading-none tracking-tight">
                      {p.label === "Jobs" ? "56 jobs" : p.label}
                    </span>
                    <span className="mt-3 block max-w-[40ch] font-display text-[15px] leading-[1.55] text-muted">{c.blurb}</span>
                  </div>
                  <span aria-hidden="true" className="arrow pt-7 font-display text-[28px] font-light leading-none">
                    →
                  </span>
                </Link>
              </li>
            );
          })}
          {DISCOVERY.map((c) => (
            <li key={c.href} className="border-t border-ink">
              <Link
                href={c.href}
                className="arrow-link row-link -mx-4 grid min-h-full grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 px-4 py-7 no-underline md:py-8"
              >
                <div>
                  <span className="mt-2 block font-display text-[clamp(1.625rem,3vw,2.25rem)] font-extrabold leading-none tracking-tight">
                    {c.label}
                  </span>
                  <span className="mt-3 block max-w-[40ch] font-display text-[15px] leading-[1.55] text-muted">{c.blurb}</span>
                </div>
                <span aria-hidden="true" className="arrow pt-7 font-display text-[28px] font-light leading-none">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
