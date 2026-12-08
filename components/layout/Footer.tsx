import Link from "next/link";
import { NAV_GROUPS } from "@/data/navigation";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-rule pb-12 pt-10">
      <Container>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 font-display sm:grid-cols-4">
          {NAV_GROUPS.map((g) => (
            <div key={g.id}>
              <p className="eyebrow text-muted">{g.label}</p>
              <ul className="mt-3 list-none space-y-2 p-0 text-[14px]">
                {g.pages.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className="text-muted no-underline hover:text-ink hover:underline">
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="mt-10 flex flex-col gap-2 border-t border-rule pt-6 font-display text-[13.5px] text-muted sm:flex-row sm:justify-between">
          <p className="max-w-[52ch]">
            An independent, practical guide to Grok Bot, SpaceXSI&rsquo;s always-on helpers. Not affiliated with SpaceXSI.
          </p>
          <p>
            <a href="/rss.xml" className="text-muted">RSS</a> · <a href="/llms.txt" className="text-muted">llms.txt</a> ·{" "}
            <a href="/api/v1/index.json" className="text-muted">JSON API</a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
