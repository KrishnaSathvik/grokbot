import { BLOG_POSTS } from "@/data/blog";
import { BOT_NEWS, PLATFORM_LABELS, RELEASES } from "@/lib/content/generated";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rfc822 = (iso: string) => new Date(`${iso.slice(0, 10)}T12:00:00Z`).toUTCString();

interface Item {
  title: string;
  link: string;
  description: string;
  date: string;
  category: string;
}

/** One feed for the guide's own posts, official announcements and app releases. */
export function GET() {
  const items: Item[] = [
    ...BLOG_POSTS.map((p) => ({ title: p.title, link: absoluteUrl(`/blog/${p.slug}`), description: p.description, date: p.modifiedAt, category: "Guide" })),
    ...BOT_NEWS.map((n) => ({ title: n.title, link: n.url, description: n.description, date: n.date, category: "Announcement" })),
    ...RELEASES.slice(0, 40).map((r) => ({
      title: `${PLATFORM_LABELS[r.platform]} ${r.version}: ${r.title}`,
      link: absoluteUrl(`/changelog#${r.id}`),
      description: r.sections.map((s) => `${s.items.length} ${s.heading.toLowerCase()}`).join(", "),
      date: r.date,
      category: "Release",
    })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 100);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(SITE_NAME)}</title>
<link>${absoluteUrl("/")}</link>
<atom:link href="${absoluteUrl("/rss.xml")}" rel="self" type="application/rss+xml"/>
<description>New guides, official Grok Bot announcements and app releases.</description>
<language>en-us</language>
<lastBuildDate>${rfc822(items[0]?.date ?? "2026-12-08")}</lastBuildDate>
${items
  .map(
    (i) => `<item>
<title>${esc(i.title)}</title>
<link>${esc(i.link)}</link>
<guid isPermaLink="false">${esc(`${i.category}:${i.link}`)}</guid>
<pubDate>${rfc822(i.date)}</pubDate>
<category>${i.category}</category>
<description>${esc(i.description)}</description>
</item>`,
  )
  .join("\n")}
</channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
