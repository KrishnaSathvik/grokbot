export type SourceKind = "official" | "community" | "outside";

export interface Source {
  title: string;
  href: string;
  description: string;
  kind: SourceKind;
}

export const SOURCES_INTRO =
  "Almost everything here comes from SpaceXSI's own pages. Prices and plans change often, so check anything important at the source.";

export const SOURCES: Source[] = [
  // Official
  { kind: "official", title: "Grok Bot — the official page", href: "https://grok.com/product/bot", description: "Product page, plans and platforms." },
  { kind: "official", title: "Introducing Grok Bot", href: "https://grok.com/news/introducing-grok-bot", description: "The launch announcement, August 2026." },
  { kind: "official", title: "The full list of ready-made helpers", href: "https://grok.com/guides/bot/templates", description: "SpaceXSI's list of ready-made helpers. The Jobs page is based on it." },
  { kind: "official", title: "Ready-made helpers marketplace", href: "https://grok.com/marketplace", description: "Where you add ready-made helpers." },
  { kind: "official", title: "SpaceXSI's guides", href: "https://grok.com/guides/bot", description: "Official how-to guides." },
  { kind: "official", title: "Grok Bot for Marketing", href: "https://grok.com/guides/bot/grok-bot-for-marketing", description: "A six-Bot marketing team." },
  { kind: "official", title: "Grok Bot for Engineering", href: "https://grok.com/guides/bot/grok-bot-for-engineering", description: "Engineering Bots that supervise cloud coding agents." },
  { kind: "official", title: "Grok Bot for GTM", href: "https://grok.com/guides/bot/grok-bot-for-gtm", description: "A sales team of Bots: Chief of Staff, prospecting, forecasting and slides." },
  { kind: "official", title: "Grok Bot for PMs", href: "https://grok.com/guides/bot/grok-bot-for-pms", description: "A product manager's team of Bots and the attention list." },
  { kind: "official", title: "Grok Bot for mobile app development", href: "https://grok.com/guides/bot/grok-bot-for-mobile-app-development", description: "A six-Bot mobile game studio." },
  { kind: "official", title: "Create and manage Bots", href: "https://docs.grok.com/grok-bot/bots", description: "When to create separate Bots, and what to approve." },
  { kind: "official", title: "Grok Bot FAQ", href: "https://docs.grok.com/grok-bot/faq", description: "SpaceXSI's official questions and answers." },
  { kind: "official", title: "Grok Bot for enterprise", href: "https://grok.com/news/grok-bot-for-enterprise", description: "How companies are using it, September 2026." },
  { kind: "official", title: "More plans", href: "https://grok.com/news/grok-bot-more-plans", description: "August 2026: SuperGrok, Cursor Pro and Cursor Teams added. Superseded for new customers by The X Subscription." },
  { kind: "official", title: "Team Bots", href: "https://grok.com/news/team-bots", description: "September 28, 2026: shared Bots with team context, plugins, credentials and per-person memories." },
  { kind: "official", title: "Introducing The X Subscription", href: "https://grok.com/news/x-subscription", description: "October 12, 2026: Grok, Grok Bot, Cursor and X Premium on one plan, with a shared usage pool." },
  { kind: "official", title: "Grok pricing", href: "https://grok.com/pricing", description: "Current X Subscription tiers and prices: Free, Plus, Premium, Super, Ultra." },
  { kind: "official", title: "Grok Bot on The X Subscription", href: "https://docs.grok.com/x-subscription/grok-bot", description: "Which X Subscription plans include Grok Bot (Premium and above) and how usage draws from the weekly shared pool." },
  { kind: "official", title: "X Subscription usage limits", href: "https://docs.grok.com/x-subscription/usage-limits", description: "How the weekly shared pool, Additional Usage and third-party model charges work." },
  { kind: "official", title: "Spending caps and alerts", href: "https://docs.grok.com/x-subscription/spending-caps", description: "Prepaid balance, monthly additional-usage limits, auto top-up and alerts on The X Subscription." },
  { kind: "official", title: "Grok Bot plans and billing (older plans)", href: "https://grok.com/help/grok-bot/plans", description: "Access through Grok Build plans and linked SuperGrok or X Premium+ accounts, weekly usage, on-demand limits and trials." },
  { kind: "official", title: "Introducing Grok Bot 1.0", href: "https://grok.com/news/grok-bot-1-0", description: "November 11, 2026: multiplayer and proactive Bots, Slack, Microsoft Teams, video calls and interactive Pages." },
  { kind: "official", title: "Cursor is now Grok Build", href: "https://grok.com/news/cursor-is-now-grok-build", description: "November 30, 2026: Cursor's coding products renamed Grok Build." },
  { kind: "official", title: "Grok Bot connectors for small businesses", href: "https://grok.com/news/grok-bot-small-business-connectors", description: "December 2, 2026: QuickBooks, Gusto, HubSpot, Shopify, Google Ads and other connectors." },
  { kind: "official", title: "Grok Bot release notes", href: "https://grok.com/product/bot/changelog", description: "Every desktop and mobile release." },
  { kind: "official", title: "Grok Bot and X", href: "https://grok.com/news/grok-bot-and-x", description: "The X connector: searching posts, reading your timeline, checking mentions, and the free API credits." },
  { kind: "official", title: "Designing Grok Bot", href: "https://grok.com/news/designing-grok-bot", description: "SpaceXSI's write-up on how the avatar was designed." },
  // Community
  { kind: "community", title: "Jérémy Perret — bloub", href: "https://github.com/jeremy-prt/bloub", description: "Open-source recreation of the avatar: its shapes, faces and colours." },
  { kind: "community", title: "grokbots.ai/studio", href: "https://grokbots.ai/studio", description: "Community avatar studio: pick a shape, expression and colour, play every animation and download it." },
  { kind: "community", title: "GrokBotDev", href: "https://github.com/ZeroPointRepo/GrokBotDev", description: "Open directory of Grok Bot prompts, plugins and use cases." },
  { kind: "community", title: "UseGrokBot", href: "https://github.com/a70win-wq/usegrokbot", description: "Searchable library of public Grok Bot workflows with attribution." },
  { kind: "community", title: "botdirectory.ai", href: "https://github.com/elie222/botdirectory.ai", description: "Directory of reusable Bot briefs." },
  { kind: "community", title: "grokbot-for-gtm", href: "https://github.com/bcharleson/grokbot-for-gtm", description: "Open-source sales outreach playbook for Grok Bot." },
  { kind: "community", title: "grokbot.dev marketing index", href: "https://grokbot.dev/categories/marketing/", description: "Community index of marketing plugins and use cases, including Marketing OS." },
  // Outside
  { kind: "outside", title: "Vellum — an outside review of the limits", href: "https://www.vellum.ai/blog/official-grok-bot-breakdown", description: "An independent look at the limits." },
];

export const SOURCE_GROUPS: { kind: SourceKind; title: string; blurb: string }[] = [
  { kind: "official", title: "Official", blurb: "SpaceXSI's product pages, announcements and docs." },
  { kind: "community", title: "Community", blurb: "Projects and lists made by the community, not by SpaceXSI." },
  { kind: "outside", title: "Other references", blurb: "Independent write-ups." },
];

export const METHODOLOGY = [
  {
    title: "Facts",
    body: "What Grok Bot does, what it costs and which plans include it come from SpaceXSI's pages listed above.",
  },
  {
    title: "Advice",
    body: "Suggestions such as which jobs to hand over, how closely to watch them and the first-week plan are this guide's own advice, based on those pages.",
  },
  {
    title: "Prices",
    body: "Prices and plans have changed several times since launch. Check the official pricing page before you buy.",
  },
]
