"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavGroup } from "@/data/navigation";

export function isCurrentPath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Desktop header: one disclosure button per group, each opening a short list
 * of links. Escape, an outside click or navigating closes it. The group that
 * holds the current page is underlined.
 */
export function NavLinks({ groups }: { groups: NavGroup[] }) {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<{ id: string; path: string } | null>(null);
  const open = openFor && openFor.path === pathname ? openFor.id : null;
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenFor(null);
        root.current?.querySelector<HTMLButtonElement>(`[data-group="${open}"]`)?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpenFor(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={root} className="flex items-center gap-1">
      {groups.map((g) => {
        // The home page sits under Learn as "Overview", but it shouldn't mark a menu as the current section.
        const active = pathname !== "/" && g.pages.some((p) => isCurrentPath(pathname, p.href));
        const expanded = open === g.id;
        return (
          <div key={g.id} className="relative">
            <button
              type="button"
              data-group={g.id}
              aria-expanded={expanded}
              aria-controls={`nav-${g.id}`}
              onClick={() => setOpenFor(expanded ? null : { id: g.id, path: pathname })}
              className={`relative inline-flex min-h-11 items-center gap-1.5 px-3 font-display text-[14px] font-semibold transition-colors hover:text-ink ${
                active ? "text-ink after:absolute after:inset-x-3 after:-bottom-[7px] after:h-0.5 after:bg-ink" : "text-muted"
              }`}
            >
              {g.label}
              <svg aria-hidden="true" viewBox="0 0 12 12" className={`h-3 w-3 transition-transform ${expanded ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
              </svg>
            </button>
            <ul
              id={`nav-${g.id}`}
              hidden={!expanded}
              className="absolute left-0 top-full z-50 mt-2 min-w-[220px] list-none border border-ink bg-paper p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
            >
              {g.pages.map((p) => {
                const current = isCurrentPath(pathname, p.href);
                return (
                  <li key={p.href}>
                    <Link
                      href={p.href}
                      aria-current={current ? "page" : undefined}
                      onClick={() => setOpenFor(null)}
                      className={`block rounded-sm px-3 py-2 font-display text-[14.5px] no-underline hover:bg-wash ${current ? "font-bold text-ink" : "font-semibold text-muted hover:text-ink"}`}
                    >
                      {p.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
