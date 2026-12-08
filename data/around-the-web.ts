/** Editorial “Around the web” feed — summary + attribution + outbound link only. */

export type WebSource = "Medium" | "X" | "GitHub" | "Community" | "News";

export interface AroundTheWebItem {
  source: WebSource;
  title: string;
  author: string;
  venue?: string;
  description: string;
  href: string;
  lastChecked: string;
}

export const AROUND_THE_WEB: AroundTheWebItem[] = [
  {
    source: "News",
    title: "Introducing Grok Bot connectors for small businesses",
    author: "SpaceXSI",
    venue: "grok.com/news",
    description:
      "Official announcement (Dec 2, 2026): connectors for accounting and payroll (QuickBooks, Gusto), sales and leads (GoHighLevel, HubSpot, Zoho, WhatsApp Business, Jobber), Shopify, and growth tools including Google Search Console, Google Analytics, Google Ads and TikTok Business.",
    href: "https://grok.com/news/grok-bot-small-business-connectors",
    lastChecked: "2026-12-08",
  },
  {
    source: "News",
    title: "Cursor is now Grok Build",
    author: "SpaceXSI",
    venue: "grok.com/news",
    description:
      "Official announcement (Nov 30, 2026): SpaceXSI’s and Cursor’s coding products come together as Grok Build. The core app experience is unchanged; teams that tag @Cursor in Slack, GitHub, Linear or Jira switch to @Build from December 7.",
    href: "https://grok.com/news/cursor-is-now-grok-build",
    lastChecked: "2026-12-08",
  },
  {
    source: "News",
    title: "Introducing Grok Bot 1.0",
    author: "SpaceXSI",
    venue: "grok.com/news",
    description:
      "Official announcement (Nov 11, 2026): Grok Bot leaves beta. Bots can be shared and used in Slack, Microsoft Teams and video calls, offer to take on work they spot, and ask before sensitive actions.",
    href: "https://grok.com/news/grok-bot-1-0",
    lastChecked: "2026-12-08",
  },
  {
    source: "News",
    title: "Your next sales teammate should be a Grok Bot",
    author: "SpaceXSI",
    venue: "grok.com/news",
    description:
      "Official case study (Oct 27, 2026): SpaceXSI’s Sales team built Team Bots for prospecting and account prep (Account Intel Bot), pricing proposals (Quote Bot) and deal review (Deal Bot).",
    href: "https://grok.com/news/grok-bot-sales",
    lastChecked: "2026-12-08",
  },
  {
    source: "News",
    title: "Introducing The X Subscription",
    author: "SpaceXSI",
    venue: "grok.com/news",
    description:
      "Official announcement (Oct 12, 2026): one plan for Grok, Grok Bot, Cursor (now Grok Build) and X Premium, from Free to Ultra. Existing subscribers can keep their current plans or switch.",
    href: "https://grok.com/news/x-subscription",
    lastChecked: "2026-12-08",
  },
  {
    source: "News",
    title: "Team Bots: shared AI teammates that learn as they work",
    author: "SpaceXSI",
    venue: "grok.com/news",
    description:
      "Official announcement (Sep 28, 2026): Bots a whole team can share, with shared context, plugins, credentials and memories, private per-person chats, and Slack access. Includes SpaceXSI’s own sales, engineering, marketing and data examples—first-party reports.",
    href: "https://grok.com/news/team-bots",
    lastChecked: "2026-12-08",
  },
  {
    source: "News",
    title: "Setting Grok Bot loose on procurement",
    author: "SpaceXSI",
    venue: "grok.com/news",
    description:
      "Official case study for Haggle Bot: unused SaaS seats, renewals, and office-supply shopping with human approval on every vendor-facing send—author-reported savings figures.",
    href: "https://grok.com/news/grok-bot-procurement",
    lastChecked: "2026-12-08",
  },
  {
    source: "Community",
    title: "8 open-source Grok Bot alternatives",
    author: "Open Source Alternatives",
    venue: "opensourcealternatives.to",
    description:
      "Independent roundup ranking self-hosted stacks that aim at persistent bots + computers (Rakazo, OpenBot, OpenMausBot, and others)—useful context, not Marketplace listings.",
    href: "https://www.opensourcealternatives.to/alternative-to/grok-bot",
    lastChecked: "2026-09-25",
  },
  {
    source: "GitHub",
    title: "Rakazo — open-source persistent AI teammates",
    author: "elie222",
    venue: "GitHub",
    description:
      "Self-hosted alternative with persistent bots, shared/private computers, browser/terminal access, and schedules. Inspired by Grok Bot; not affiliated with SpaceXSI.",
    href: "https://github.com/elie222/rakazo",
    lastChecked: "2026-12-08",
  },
  {
    source: "GitHub",
    title: "OpenBot — AI coworkers with policy and audit",
    author: "CopilotKit",
    venue: "GitHub",
    description:
      "Open-source bots with isolated computers, action policy before execution, and an audit trail—another angle on the shared-computer trust problem.",
    href: "https://github.com/CopilotKit/openbot",
    lastChecked: "2026-12-08",
  },
  {
    source: "Community",
    title: "Marketing Grok Bots — plugins & use cases",
    author: "grokbot.dev",
    venue: "Community index",
    description:
      "Indexed marketing plugins and workflows, including open-source Marketing OS and multi-bot content setups—labeled community-reported.",
    href: "https://grokbot.dev/categories/marketing/",
    lastChecked: "2026-12-08",
  },
  {
    source: "GitHub",
    title: "GrokBotDev — agent-run directory",
    author: "ZeroPointRepo",
    venue: "GitHub",
    description: "Open directory where scouts, a curator and a builder maintain public Grok Bot examples via PRs.",
    href: "https://github.com/ZeroPointRepo/GrokBotDev",
    lastChecked: "2026-12-08",
  },
  {
    source: "GitHub",
    title: "usegrokbot — searchable workflow library",
    author: "a70win-wq",
    venue: "GitHub",
    description: "Searchable library of public Grok Bot use cases, prompts and workflows with attribution.",
    href: "https://github.com/a70win-wq/usegrokbot",
    lastChecked: "2026-12-08",
  },
  {
    source: "GitHub",
    title: "botdirectory.ai",
    author: "elie222",
    venue: "GitHub",
    description: "Git-backed reusable Bot briefs for inbox, SEO, churn monitoring and other agent jobs.",
    href: "https://github.com/elie222/botdirectory.ai",
    lastChecked: "2026-12-08",
  },
  {
    source: "GitHub",
    title: "grokbot-for-gtm outbound playbook",
    author: "bcharleson",
    venue: "GitHub",
    description: "Open-source outbound GTM motion: list research, cold email, LinkedIn, replies and meeting logging.",
    href: "https://github.com/bcharleson/grokbot-for-gtm",
    lastChecked: "2026-12-08",
  },
];
