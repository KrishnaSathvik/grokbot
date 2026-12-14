import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ContentHeader } from "@/components/layout/ContentHeader";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const NEXT_STEPS = [
  { href: "/search", label: "Search the site" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/jobs", label: "Jobs" },
];

export default function NotFound() {
  return (
    <>
      <ContentHeader eyebrow="404" title="Page not found">
        <p>That address doesn&rsquo;t match a page here. It may have moved or been removed.</p>
      </ContentHeader>
      <main id="main" className="pb-24 pt-2 md:pb-32">
        <Container>
          <ul className="list-none border-t border-ink p-0 font-display">
            {NEXT_STEPS.map((s) => (
              <li key={s.href} className="border-b border-rule">
                <Link href={s.href} className="arrow-link row-link -mx-4 flex items-center justify-between px-4 py-4 text-[19px] font-extrabold no-underline">
                  {s.label}
                  <span aria-hidden="true" className="arrow">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </main>
    </>
  );
}
