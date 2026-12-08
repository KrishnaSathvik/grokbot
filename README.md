# Grok Bot Explained

A static-first [Next.js](https://nextjs.org) guide to **Grok Bot**, SpaceXSI’s always-on helpers. It explains what Grok Bot is, how it works, what it costs and what to trust it with. It also keeps a searchable directory of every Bot, plugin, connector and release on the official marketplaces, imported from official pages with the manual scripts below.

Stack: Next.js 16, React 19, Tailwind CSS 4, TypeScript, Vitest and Playwright. Node 22.18 or later is needed, because the content scripts are plain `.ts` files run by Node.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Production preview:

```bash
npm run build
npm start
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Production build (every page is prerendered) |
| `npm start` | Serve the production build |
| `npm run typecheck` | TypeScript (`tsc --noEmit`) |
| `npm run lint` | ESLint |
| `npm test` | Vitest unit tests, including content and dataset validation |
| `npm run test:e2e` | Playwright e2e on desktop and mobile (build first) |
| `npm run sync` | Re-import every official dataset, then validate |
| `npm run sync:bots` / `sync:plugins` / `sync:releases` / `sync:news` / `sync:community` | Re-import one dataset |
| `npm run validate:content` | Validate the committed datasets |
| `npm run check:links` | Check outbound links (`-- --sample 100` for a sample) |
| `npm run og` | Render Open Graph images into `public/og/` (build first) |

## Content model

There are two kinds of content, kept apart on purpose.

**Imported data** lives in `data/generated/*.json` and is produced by `scripts/sync-*.ts` from official pages:

| Dataset | Source |
| --- | --- |
| `bots.json` | Bot Marketplace: listings, playbooks, routines, apps, avatar shape and colour |
| `plugins.json` | Plugin marketplace: plugins and connectors |
| `releases.json` | Desktop, iPhone and Android changelog |
| `news.json` | Official announcements |
| `community.json` | Metadata from the community grokbot.dev index, flagged as stale when it stops updating |

Each file records its source, `updatedAt` (when the records last changed), `checkedAt`, a content hash and a count. A sync that fails validation (`lib/validation/generated.ts`), or that returns far fewer records than the last good file, is refused, and the last good file is kept. Pages read this data only through `lib/content/generated.ts`.

**Hand-written content** lives in `data/` as typed TypeScript (types in `lib/content/types.ts`):

- `features.ts`, `glossary.ts`, `recipes.ts` (skill and routine recipes), `collections.ts`
- `reference/*.ts`: long-form pages (Team Bots, Pages, templates, security, troubleshooting, developers, compare), drawn by one `ReferencePage` component
- `blog*.ts`, `wild.ts`, `jobs.ts`, `cost.ts`, `sources.ts` and the original guide chapters

Product facts carry official source links. Editorial judgements, such as a Bot’s suggested oversight level (`lib/content/oversight.ts`), are labelled as the guide’s suggestion wherever they appear.

## Pages

Navigation is grouped in `data/navigation.ts` (`NAV_GROUPS`). The header dropdowns, the mobile menu, the footer, the sitemap and `llms.txt` all read from it.

| Group | Routes |
| --- | --- |
| Learn | `/`, `/how-it-works`, `/getting-started`, `/features`, `/pricing`, `/trust-and-cost`, `/compare`, `/glossary` |
| Explore | `/bots`, `/bots/[slug]`, `/plugins`, `/plugins/[slug]` (connectors), `/jobs`, `/skills`, `/routines`, `/collections`, `/avatar-system` |
| Resources | `/team-bots`, `/pages`, `/templates`, `/security`, `/troubleshooting`, `/developers`, `/sources` |
| Stay updated | `/whats-new`, `/changelog`, `/blog`, `/blog/[slug]`, `/in-the-wild`, `/in-the-wild/[slug]` |

Also served: `/search` (client-side search over `/search-index.json`), `/rss.xml`, `/llms.txt`, `/llms-full.txt`, and a read-only JSON API at `/api/v1/{index,bots,plugins,releases,news,recipes,jobs}.json`. All of them are generated at build time.

SEO fields live in `data/seo.ts`; reference pages carry their own. Every page has an Open Graph image in `public/og/`.

## Refreshing the data

Nothing updates on a schedule. Imported data changes only when someone runs the scripts below and commits the result.

```bash
npm run sync              # re-import all five datasets, then validate them
```

Or refresh one dataset at a time:

```bash
npm run sync:bots         # data/generated/bots.json — Bot Marketplace
npm run sync:plugins      # data/generated/plugins.json — plugins and connectors
npm run sync:releases     # data/generated/releases.json — desktop, iPhone and Android changelog
npm run sync:news         # data/generated/news.json — official announcements
npm run sync:community    # data/generated/community.json — grokbot.dev index metadata
```

Then review and ship:

1. `git diff data/generated/` and read what changed. A sync that fails validation, or returns far fewer records than before, leaves the file untouched and says why.
2. `npm run validate:content`
3. `npm run lint && npm run typecheck && npm test`
4. `npm run build`, then `npm run test:e2e` if pages changed shape.
5. Update any hand-written text that quotes the changed facts (counts, latest versions, prices).
6. Commit and deploy.

Occasional checks, also manual:

- `npm run check:links` fetches every outbound link once and checks that each `#anchor` exists on its page. It exits non-zero on broken links or missing anchors. Some sites refuse automated requests; those are listed separately and are not failures.
- `npm run build && npm run og [names…]` re-renders Open Graph cards from `scripts/render-og.ts` into `public/og/`. Card text lives in that file; keep it to facts the page itself states.

## CI

`.github/workflows/`:

- **`ci.yml`** runs lint, typecheck, content validation, unit tests and the production build on pull requests and on pushes to `main`. It only reads the repository.
- **`link-check.yml`** runs `npm run check:links` when started by hand from the Actions tab. It has no schedule and writes nothing.

## Deploy

1. Copy `.env.example` to `.env.local`, or set the variables in your host.
2. On the production deployment set `SITE_URL=https://www.grokbotexplained.app` (no trailing slash or path) and `SITE_INDEXING=true`.
3. Leave `SITE_INDEXING` unset on previews and staging. Vercel preview deployments stay noindex either way.
4. Deploy from this folder. Vercel works out of the box.

Canonical URLs, Open Graph, the sitemap and robots all read from `lib/site.ts`. Without `SITE_URL`, canonical tags are left out, and social URLs fall back to localhost for local work. Details are in [`docs/seo.md`](docs/seo.md).

## Layout

- `app/`: routes, route handlers (RSS, API, llms, search index), sitemap, robots
- `components/`: the layout shell and one folder per area (`directory/`, `reference/`, `recipes/`, `changelog/`, `search/`, `avatar/` and others)
- `lib/avatar/`: the avatar engine in pure TypeScript, including procedural versions of the Marketplace shape names
- `lib/content/`: dataset loaders, content types, oversight and collection helpers
- `scripts/`: sync, validation, link-check and OG rendering scripts
- `data/`: typed content and `data/generated/` datasets
- `tests/`: Vitest unit tests and Playwright e2e tests

## License

Private, all rights reserved unless otherwise noted. Imported records belong to their sources and link back to them.
