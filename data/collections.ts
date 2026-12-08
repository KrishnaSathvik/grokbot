import type { Collection } from "@/lib/content/types";

/**
 * Hand-picked starting sets. Every `ref` points at something on this site
 * (a Marketplace Bot slug, a recipe slug, a connector slug or an internal
 * page), and the unit tests check that each one resolves. The picks and notes
 * are this guide's editorial judgement.
 */
export const COLLECTIONS: Collection[] = [
  {
    slug: "first-week",
    title: "Your first week",
    summary: "Low-risk jobs that read and report, so you can see how a Bot works before it acts for you.",
    audience: "Anyone new to Grok Bot",
    items: [
      { kind: "page", ref: "/getting-started", note: "What to say on day one and how to pick a first job." },
      { kind: "recipe", ref: "daily-agenda-and-inbox-brief", note: "A morning brief that only reads your calendar and inbox." },
      { kind: "recipe", ref: "reading-list-digest", note: "Useful from day one, with nothing to approve." },
      { kind: "recipe", ref: "meeting-notes-to-actions", note: "Turns notes into a list you check before anything is sent." },
      { kind: "bot", ref: "the-morning-newspaper", note: "A ready-made Marketplace Bot to compare with your own." },
      { kind: "page", ref: "/security", note: "Read how approvals work before you connect more apps." },
    ],
  },
  {
    slug: "founder",
    title: "Founder’s desk",
    summary: "Research, pipeline and investor-facing work for someone running a small company.",
    audience: "Founders and solo operators",
    items: [
      { kind: "recipe", ref: "competitor-news-digest", note: "A weekly read on what competitors shipped and said." },
      { kind: "recipe", ref: "weekly-cash-snapshot", note: "Cash and burn in one place, read-only." },
      { kind: "recipe", ref: "pre-meeting-account-brief", note: "Show up to every call prepared." },
      { kind: "bot", ref: "pitch-deck-coach", note: "Feedback on a deck before it goes out." },
      { kind: "bot", ref: "product-idea-stress-test", note: "Pressure-tests an idea before you build it." },
      { kind: "page", ref: "/blog/grok-bot-for-founders", note: "The full founder guide." },
    ],
  },
  {
    slug: "small-business",
    title: "Small business back office",
    summary: "Bills, receipts, vendors and customer questions, with every payment behind your yes.",
    audience: "Owners of small businesses",
    items: [
      { kind: "recipe", ref: "vendor-invoice-intake", note: "Collects invoices into one list; it never pays them." },
      { kind: "recipe", ref: "missing-receipt-reminders", note: "Drafts the reminders; you send them." },
      { kind: "recipe", ref: "vendor-renewal-tracker", note: "No more surprise renewals." },
      { kind: "recipe", ref: "support-reply-drafting", note: "Drafts replies in your voice for you to check." },
      { kind: "plugin", ref: "ramp", note: "Spend data for the money routines." },
      { kind: "page", ref: "/blog/grok-bot-for-small-businesses", note: "The full small-business guide." },
    ],
  },
  {
    slug: "engineering-team",
    title: "Engineering team",
    summary: "Briefings, CI triage and release notes that read your repos without changing them.",
    audience: "Engineering leads and developers",
    items: [
      { kind: "recipe", ref: "daily-engineering-briefing", note: "One linked summary each weekday morning." },
      { kind: "recipe", ref: "ci-failure-first-look", note: "A first diagnosis when main goes red." },
      { kind: "recipe", ref: "release-notes-from-merged-prs", note: "Drafted from what actually merged." },
      { kind: "plugin", ref: "github", note: "The connector most engineering Bots use." },
      { kind: "plugin", ref: "linear", note: "Issues, statuses and due dates." },
      { kind: "bot", ref: "engineer-bot", note: "A Marketplace Bot built for engineering work." },
      { kind: "page", ref: "/developers", note: "MCP, skills and plugins if you want to build your own tools." },
    ],
  },
  {
    slug: "sales-desk",
    title: "Sales desk",
    summary: "Account research, call prep and follow-ups, with the CRM writes kept behind approval.",
    audience: "Account executives and founders who sell",
    items: [
      { kind: "bot", ref: "account-book", note: "Account research and pre-call briefs from the Grok Bot Team." },
      { kind: "recipe", ref: "discovery-call-prep", note: "A short prep sheet before each call." },
      { kind: "recipe", ref: "post-call-follow-up-email", note: "A draft follow-up waiting for your edit." },
      { kind: "recipe", ref: "stale-deal-review", note: "Finds deals that have gone quiet." },
      { kind: "plugin", ref: "hubspot", note: "CRM context for briefs and follow-ups." },
      { kind: "page", ref: "/blog/grok-bot-for-sales-gtm", note: "The full sales and GTM guide." },
    ],
  },
  {
    slug: "marketing-team",
    title: "Marketing team",
    summary: "Search reporting, campaign drafts and competitor watching for a small marketing team.",
    audience: "Marketers and content leads",
    items: [
      { kind: "bot", ref: "seo-aeo-desk", note: "Search and AI-answer visibility in one desk." },
      { kind: "recipe", ref: "weekly-search-performance-report", note: "A weekly read of what moved." },
      { kind: "recipe", ref: "competitor-pricing-page-watch", note: "A watch routine for pricing pages." },
      { kind: "recipe", ref: "campaign-brief-builder", note: "Turns a goal into a brief to review." },
      { kind: "bot", ref: "website-ops", note: "Keeps a marketing site in shape." },
      { kind: "page", ref: "/blog/grok-bot-for-marketing", note: "The full marketing guide." },
    ],
  },
  {
    slug: "support-desk",
    title: "Support desk",
    summary: "Triage, themes and drafted replies, with refunds and customer messages behind approval.",
    audience: "Support leads and small support teams",
    items: [
      { kind: "recipe", ref: "urgent-ticket-escalation-summary", note: "Surfaces what can’t wait." },
      { kind: "recipe", ref: "weekly-support-themes", note: "What customers asked about most this week." },
      { kind: "recipe", ref: "refund-request-review", note: "Checks the facts; a person approves the refund." },
      { kind: "recipe", ref: "help-article-from-tickets", note: "Drafts help articles from repeated questions." },
      { kind: "page", ref: "/team-bots", note: "Share one support Bot with the whole team." },
    ],
  },
  {
    slug: "job-search",
    title: "Job search",
    summary: "Watch target companies, tailor applications and prepare for interviews.",
    audience: "People looking for a new role",
    items: [
      { kind: "recipe", ref: "target-company-job-watch", note: "A watch on the careers pages you care about." },
      { kind: "recipe", ref: "resume-tailoring", note: "A tailored draft for each role, for you to edit." },
      { kind: "recipe", ref: "interview-prep-pack", note: "Company research and likely questions." },
      { kind: "recipe", ref: "application-reply-tracker", note: "Keeps track of who wrote back." },
      { kind: "recipe", ref: "networking-outreach-drafts", note: "Drafts only; you send." },
    ],
  },
];
