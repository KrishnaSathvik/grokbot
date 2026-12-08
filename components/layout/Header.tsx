import Image from "next/image";
import Link from "next/link";
import { NAV_GROUPS } from "@/data/navigation";
import { Container } from "./Container";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <Container className="flex min-h-16 items-center justify-between gap-4 py-1.5">
        <Link
          href="/"
          className="flex flex-none items-center gap-2.5 font-display text-[15px] font-extrabold no-underline"
          aria-label="Grok Bot Explained — overview"
        >
          <Image src="/android-chrome-192x192.png" alt="" width={28} height={28} className="rounded-md" priority />
          Grok Bot
        </Link>
        <div className="flex items-center gap-2">
          <nav aria-label="Site" className="hidden items-center lg:flex">
            <NavLinks groups={NAV_GROUPS} />
          </nav>
          <Link
            href="/search"
            aria-label="Search"
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-muted no-underline hover:text-ink"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 4.5 4.5" />
            </svg>
          </Link>
          <MobileMenu groups={NAV_GROUPS} />
        </div>
      </Container>
    </header>
  );
}
