# SEO configuration

- `data/seo.ts`: page titles, descriptions and social copy. Reference pages derive theirs from `data/reference/`. `ogPath()` maps each route to its card in `public/og/`.
- `lib/site.ts`: site identity, canonical origin, indexing switch, and the `pageMetadata` / `articleMetadata` helpers.
- `public/og/*.png`: one 1200 × 630 card per page (27 in all), rendered by `scripts/render-og.ts` in a single shared design. Blog posts share `blog.png`; Bot, plugin and project detail pages share their hub's card.
- `app/sitemap.ts`, `app/robots.ts`, `app/rss.xml`, `app/llms.txt`, `app/llms-full.txt`: all generated at build time from the same data.

## Content layers

- **Guide pages** stay the canonical explanations. **Reference pages** (features, pricing, security and the rest) carry official source links.
- **`/blog`** targets narrower questions. Each post ships `BlogPosting` and `BreadcrumbList` JSON-LD and links back into the guide.
- **`/in-the-wild`** groups curated entries by where they came from (official guides, Marketplace, open source, community). Community entries say their claims are the poster's own.
- **Around the web** on the blog index is summary, attribution and an outbound link only, never a republication.
- **`/search`** is `noindex` and left out of the sitemap.

## Production setup

On the production deployment only:

```
SITE_URL=https://www.grokbotexplained.app
SITE_INDEXING=true
```

then rebuild. Indexing needs all three of a configured origin, a production build and `SITE_INDEXING=true`; Vercel preview deployments stay noindex even if they inherit the variables. Without `SITE_URL`, canonical tags are left out and social URLs fall back to localhost for local work. While indexing is off, every page is `noindex` and the sitemap is empty. Robots always allows crawling, so crawlers can read the noindex tags.

All pages export absolute titles, so there are no doubled brand suffixes. Every page has its own Open Graph and Twitter image with alt text.

## Artwork

The supplied logo is kept as is. The avatar page shows 15 exported animation states as still previews; they are not advertised as live animations.

## Verification

```bash
SITE_URL=https://www.grokbotexplained.app SITE_INDEXING=true npm run build
npm start
```

Then check `/robots.txt`, `/sitemap.xml`, `/rss.xml`, `/llms.txt`, and the canonical, `og:image` and JSON-LD tags of a few pages. Rebuild without the variables before running `npm run test:e2e`.
