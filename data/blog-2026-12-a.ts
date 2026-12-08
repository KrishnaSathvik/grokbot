import type { BlogPost } from "./blog";

const DATE = "2026-12-08";

const DOCS = "https://docs.grok.com";
const NEWS = "https://grok.com/news";
const CHANGELOG = "https://grok.com/product/bot/changelog";

/** December 2026 batch A: 1.0 recap, pricing, product lineup, cloud computer, memory. */
export const BLOG_DEC_A: BlogPost[] = [
  // ---------------------------------------------------------------------------
  // 1. Grok Bot 1.0
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-1-0-whats-new",
    title: "Everything New in Grok Bot 1.0 (and What Followed Through 1.7.0)",
    seoTitle: "Grok Bot 1.0: Everything New, From Team Bots to Live Pages",
    description:
      "Grok Bot 1.0 brought shared Bots, meetings and proactive work. Here is what changed on Nov 11, 2026, and what landed in the releases up to 1.7.0.",
    ogTitle: "Everything New in Grok Bot 1.0",
    ogDescription: "Team Bots in Slack and Teams, meetings, proactive work, event routines and live Pages.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Product update",
    group: "start",
    related: [
      { href: "/whats-new", label: "What’s new" },
      { href: "/changelog", label: "Changelog" },
      { href: "/team-bots", label: "Team Bots" },
      { href: "/pages", label: "Pages" },
    ],
    blocks: [
      {
        type: "p",
        text: "SpaceXSI released Grok Bot 1.0 on November 11, 2026. It was the first release out of beta, and it changed what a Bot is for: less a private assistant, more a teammate that several people share.",
      },
      {
        type: "p",
        text: "The desktop app has moved quickly since then. Version 1.7.0 shipped on December 3. This post covers the 1.0 announcement first, then the changes in the release notes that matter most for day-to-day work.",
      },
      { type: "h2", text: "The short version" },
      {
        type: "ul",
        items: [
          "Multiplayer: Team Bots can be shared with specific people or groups and used in Slack, Microsoft Teams and video calls.",
          "Proactive: your primary Bot can spot work and offer to take it on, then ask before risky actions.",
          "More capable: better browser use, documents, slide decks and interactive Pages, and fewer unnecessary approval prompts.",
          "Since 1.0: routines that start on events, routines that can buy within a limit, and Pages with live data, comments and buttons.",
        ],
      },
      {
        type: "h2",
        text: "The three headline changes in 1.0",
        href: `${NEWS}/grok-bot-1-0`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "The announcement grouped the release into three improvements. Multiplayer teammates: you can share Bots and bring them into Slack, Microsoft Teams and video calls. Proactive teammates: Bots can recognise work that needs doing and offer to take it on. More capable teammates: Bots are faster and more reliable in the browser and with complex work such as documents and presentations.",
      },
      {
        type: "p",
        text: "It also listed smaller changes since beta. Bots handle sign-ins more smoothly, have improved connections to Gmail, Google Calendar and GitHub, and understand better when you have already authorised an action. Team Bots gained settings and analytics so you can manage what a Team Bot knows and see how your team uses it.",
      },
      {
        type: "p",
        text: "On plans, the announcement said Team Bots are available on Team and Enterprise plans, and Meetings on Team, Enterprise and Ultra plans, with Enterprise admins turning Meetings on in settings.",
      },
      {
        type: "h2",
        text: "Team Bots in Slack and Microsoft Teams",
        href: `${DOCS}/grok-bot/team-bots`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Team Bots launched in public beta on September 28. With 1.0, a Team Bot can be shared with specific people or groups, not only a whole team. Each person’s chat with it stays private, including from the owner and Managers.",
      },
      {
        type: "p",
        text: "The 1.0.1 release notes describe how Microsoft Teams works: a team admin turns it on, an owner or Manager connects the Bot, and a Teams admin approves it. The same release added shared connectors, where an owner or Manager shares their own app login once a team admin turns on Allow Shared Logins, and a Review learnings queue for what teammates teach the Bot.",
      },
      {
        type: "p",
        text: "Slack got steady attention afterwards. In 1.3.0, saying a Bot’s name in a Slack group direct message wakes it the same way an @mention does, replies became one short plain paragraph unless you ask for a breakdown, and when one Bot hands work to another the answer comes back in your Slack direct message. In Microsoft Teams, someone who has not linked a Grok Bot account can still get a reply from the team’s Bot.",
      },
      {
        type: "h2",
        text: "Bots in your meetings",
        href: `${DOCS}/grok-bot/meetings`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "From 1.0.1, a Bot can join a Google Meet, Zoom or Microsoft Teams call from a link, answer in the meeting chat and send a summary afterwards. The current meetings documentation lists Team, Enterprise, Ultra and Super plans; the 1.0 announcement listed Team, Enterprise and Ultra, so check your own plan screen.",
      },
      {
        type: "p",
        text: "Version 1.1.0 added controls that matter in practice. Disable Interactivity keeps the Bot in a meeting without speaking or posting, and Turn Off Camera hides its camera. For large or external calls, the Bot joins listen-only and asks whether the meeting is trusted before it takes part. In 1.3.0 the Bot became able to name who was in a meeting it joined.",
      },
      {
        type: "h2",
        text: "Proactive work, with you still deciding",
        href: `${DOCS}/grok-bot/initiative`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "The initiative documentation is careful about what “proactive” means. Your primary Bot offers to take on work and flags problems such as an app that signed you out. It never sets up a routine on its own: on desktop it shows a Suggested routine card with Add and Dismiss.",
      },
      {
        type: "p",
        text: "One change does not wait for a yes. The primary Bot can move one of its own scheduled routines onto an event trigger, but only routines that are on and only report what they find. It tells you in chat after each move. Team admins can turn off Proactive messages for the team’s Bots from the dashboard (1.2.0), and you can tell a Bot to stop texting you first or messaging you first in its app (1.1.0).",
      },
      {
        type: "h2",
        text: "Routines that react to events, and routines that buy",
        href: CHANGELOG,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Version 1.4.0 let routines start when an event comes in instead of on the next scheduled check. The release notes list Slack, GitHub, Origin, Microsoft Teams, Linear, Sentry, PagerDuty, Gmail, a Bot’s own email inbox and webhooks. Filters let a routine start only when specific conditions are met, and event-based routines don’t use credits on scheduled checks.",
      },
      {
        type: "p",
        text: "The same release let routines buy for you. A routine you allow can finish a checkout within the limit you set, or leave an order card for you to pay. Setup happens on a card with a max price, Allow and Stop, and the routine ships only to a saved Vault address. In 1.7.0, a routine on your own unshared Bot can also fill your saved logins on the sites they are saved for.",
      },
      {
        type: "h2",
        text: "Pages: live data, comments and buttons",
        href: CHANGELOG,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Pages are the reports, dashboards and trackers a Bot builds for you to read. The 1.0 announcement described them as interactive Pages you can edit together or ask a Bot to keep updated. Version 1.7.0 is the biggest Pages release so far:",
      },
      {
        type: "ul",
        items: [
          "Click or select any part of a Page and leave a comment, and the Bot edits that spot. You can send several comments at once.",
          "Pages can pull live data from connected apps, and each person who opens the same Page sees their own data from their own apps.",
          "Buttons on a Page can run a Bot’s routines, or take an action in a connected app after you confirm.",
          "The first time a Page reads, changes or runs something in a connected app, it asks you once for that Page.",
          "Pages can use D3 and three.js, plus photos, screenshots, generated images and brand colours.",
          "Pages are now available on Enterprise teams. The Files and results documentation still says otherwise, so the release notes are the newer source here.",
        ],
      },
      { type: "h2", text: "Approvals and safety changes worth knowing" },
      {
        type: "p",
        text: "Several releases changed how much you get asked. In 1.2.3, connector pages let you set each tool to Always allow, Auto-review, Needs approval or Blocked. In 1.4.0, approval cards that belong together show as one stack you can approve at once. In 1.2.0, command approval cards show the exact command in full, and Allow once runs it one time only.",
      },
      {
        type: "p",
        text: "Other fixes are less visible but useful. Card numbers, expiry dates and security codes are removed from memories (1.1.0 to 1.3.0), and destructive Google Analytics tools ask for approval before they run (1.3.0). Since 1.2.3, signing up for Grok Bot requires you to be 18 or older.",
      },
      { type: "h2", text: "What this means for how you use it" },
      {
        type: "p",
        text: "Our reading of the release notes: 1.0 made Bots easier to share, and the releases since have made them easier to leave running. That raises the value of setting boundaries before you share or automate.",
      },
      {
        type: "ul",
        items: [
          "Give each Team Bot one job, and add a second Manager so Review learnings doesn’t wait on one person.",
          "Prefer event triggers for routines that only watch and report; keep anything that sends, posts or buys behind an approval.",
          "If you let a routine buy, set the lowest max price that still does the job.",
          "Use the new per-tool settings on connector pages to block tools a Bot has no reason to use.",
        ],
      },
      { type: "h2", text: "Where to go next" },
      {
        type: "p",
        text: "For a running list of releases, see What’s new and the Changelog. To set up a shared Bot, start with Team Bots. To build reports and dashboards, read our Pages guide, and for scheduled and event-driven work, see Routines.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. Pricing
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-pricing-x-subscription",
    title: "Grok Bot Pricing Explained: The X Subscription",
    seoTitle: "Grok Bot Pricing Explained: Plans, Usage Pool and Top-ups",
    description:
      "Which X Subscription plans include Grok Bot, how the shared weekly pool works, and how top-ups, spending caps and alerts control what you pay.",
    ogTitle: "Grok Bot Pricing Explained",
    ogDescription: "Plans, the shared weekly pool, Additional Usage, caps vs alerts, and older plans.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Pricing",
    group: "start",
    related: [
      { href: "/pricing", label: "Pricing" },
      { href: "/trust-and-cost", label: "Trust & cost" },
      { href: "/routines", label: "Routines" },
      { href: "/getting-started", label: "Getting started" },
    ],
    blocks: [
      {
        type: "p",
        text: "Grok Bot has no subscription of its own. Since October 12, 2026, new customers get it through The X Subscription, one plan that covers Grok, Grok Bot, Grok Build (formerly Cursor) and X benefits.",
      },
      {
        type: "p",
        text: "That makes the price question two questions. Which plan includes Grok Bot? And what happens when you use more than the plan includes? This guide answers both from the official documentation.",
      },
      {
        type: "h2",
        text: "The five plans",
        href: `${DOCS}/x-subscription/pricing`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "These are the US list prices from the pricing documentation. Included usage is shown as a multiple of the Plus plan. Prices don’t include sales tax.",
      },
      {
        type: "table",
        headers: ["Plan", "Monthly", "Annual", "Included usage", "Grok Bot"],
        rows: [
          ["Free", "$0", "$0", "Limited", "Not included"],
          ["Plus", "$8/mo", "$80/yr ($7/mo)", "Base", "Not included"],
          ["Premium", "$30/mo", "$300/yr ($25/mo)", "4x", "Included"],
          ["Super", "$100/mo", "$1000/yr ($84/mo)", "15x", "Included"],
          ["Ultra", "$200/mo", "$2000/yr ($167/mo)", "50x", "Included"],
        ],
      },
      {
        type: "p",
        text: "The launch announcement described Premium as the benefits of SuperGrok, Cursor Pro and X Premium+, which previously cost $90 a month combined. For current prices and terms, the docs point to x.ai/pricing.",
      },
      {
        type: "h2",
        text: "Which plans include Grok Bot",
        href: `${DOCS}/x-subscription/grok-bot`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Grok Bot is included on Premium, Super and Ultra, for individuals and team seats. Free and Plus don’t include it. Super and Ultra give larger shared weekly allowances than Premium.",
      },
      {
        type: "p",
        text: "There is one plan-specific feature to watch. Meetings, where a Bot joins a video call, are listed for Team, Enterprise, Ultra and Super plans in the meetings documentation, so an individual Premium plan does not include them. Team Bots need a Team or Enterprise plan and at least one other person on the team.",
      },
      {
        type: "h2",
        text: "One weekly pool, shared across products",
        href: `${DOCS}/x-subscription/usage-limits`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Each paid seat gets a weekly pool of included usage. Grok Bot draws from the same pool as the Grok apps and Grok Build. It is not a separate, additive allowance for Bots. Usage rates vary by product, so different activities draw different amounts.",
      },
      {
        type: "p",
        text: "Grok Bot picks the model for each task and has no model picker. According to the Grok Bot FAQ, usage is recorded as Grok Bot usage rather than by provider or model, and how fast you use it depends on the kind of work and how much effort each task takes.",
      },
      {
        type: "p",
        text: "Routines are where the pool goes fastest. The skills and routines documentation warns that an hourly schedule, a short interval or a Slack trigger on a busy channel can use a week of usage in a day. Each test run also spends usage, because it does the work.",
      },
      {
        type: "h2",
        text: "Past the pool: Additional Usage and top-ups",
        href: `${DOCS}/x-subscription/prepaid-balance`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Once a seat uses its weekly pool, further first-party usage becomes Additional Usage. It is paid from prepaid credit that you add with top-ups, not from an after-the-fact bill.",
      },
      {
        type: "ul",
        items: [
          "Manual top-up: Buy credits adds prepaid credit when you choose.",
          "Auto Top-up: off unless you turn it on. When on, it charges your saved card when your balance drops below a threshold you set. Switching to The X Subscription does not turn it on for you.",
          "Credit grants: some promotions add grants, shown separately with their expiry date, and applied to eligible usage across Grok, Grok Bot and Grok Build depending on the grant.",
        ],
      },
      {
        type: "p",
        text: "Everything lives under Additional usage credits on Billing & invoices at grok.com/dashboard/billing. Prepaid credit you have already spent isn’t refundable.",
      },
      {
        type: "h2",
        text: "Spending caps stop usage. Alerts don’t.",
        href: `${DOCS}/x-subscription/spending-caps`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "This is the distinction most people get wrong. The documentation describes four separate controls: the shared weekly pool, the prepaid balance, the monthly additional usage limit (the spending cap), and Auto Top-up.",
      },
      {
        type: "p",
        text: "Additional Usage stops when the prepaid balance is empty or a monthly limit is reached. Adding credit does not raise the cap, so you can have money in your balance and still be blocked. Spend alerts, where available, only warn you. To put a hard stop on paid usage, set a monthly additional usage limit.",
      },
      {
        type: "p",
        text: "One more caveat from the Grok Bot FAQ: a cap does not stop a Bot in the middle of a run, so a running task can go a little past it.",
      },
      { type: "h2", text: "Third-party models" },
      {
        type: "p",
        text: "In Grok Build, third-party models are not part of the included pool. They are billed at API list prices from the first use and paid from prepaid credit. Team and Enterprise accounts also pay a Grok Build token rate of $0.25 per million tokens on eligible third-party requests; individual plans don’t.",
      },
      {
        type: "p",
        text: "Grok Bot works differently. It may route a task to a first-party SpaceXSI model or to a third-party model from a provider on its sub-processor list. You can’t choose, and the FAQ says that routing doesn’t change what you pay per token.",
      },
      { type: "h2", text: "Teams" },
      {
        type: "p",
        text: "Team seats cost the same as individual plans: $30 per seat on Premium, $100 on Super and $200 on Ultra. You can mix tiers on one team, and Plus isn’t available for teams.",
      },
      {
        type: "p",
        text: "Each seat keeps its own weekly pool; seats don’t share pools. The team shares one prepaid balance for Additional Usage. On self-serve teams, admins can set a team-wide monthly limit, a default per-member limit, and per-member overrides. When a Team Bot answers someone in a shared chat, the Team Bots documentation says it uses that person’s usage.",
      },
      {
        type: "h2",
        text: "Older plans, switching and trials",
        href: `${DOCS}/x-subscription/do-i-have-to-switch`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Existing SuperGrok, Cursor (now Grok Build) and X Premium plans continue unless you change or cancel them. On a legacy Cursor plan, Grok Bot is included with every paid individual plan and with Cursor Teams, and extra usage runs as on-demand usage if you enable it.",
      },
      {
        type: "p",
        text: "Switching is optional and permanent. A completed switch can’t be undone, and Support can’t undo it. Old plans you select are cancelled at checkout with a prorated refund, but a Cursor subscription billed through the Apple App Store has to be cancelled through Apple.",
      },
      {
        type: "p",
        text: "Some accounts see Start trial on the access screen. The FAQ describes the trial as a usage credit with a 7-day window that never turns into a paid plan. It is drawn down by agent steps and tokens, not message count, so one large task can use all of it. An App Store trial started in the iOS app is different: Apple runs it, and it becomes a paid subscription unless you cancel.",
      },
      { type: "h2", text: "How to choose a plan" },
      {
        type: "p",
        text: "This is our advice, not official guidance. Start on Premium unless you already know you need Meetings or heavy routine use. Watch the Usage view for two or three weeks before you upgrade.",
      },
      {
        type: "ul",
        items: [
          "Set a monthly additional usage limit on day one. Leave Auto Top-up off until you know your weekly pattern.",
          "Widen schedules and narrow Slack triggers before you buy more usage.",
          "Use Test sparingly on routines that do heavy work.",
          "If you are on an older plan, compare included usage carefully before switching, because you can’t switch back.",
        ],
      },
      { type: "h2", text: "Where to go next" },
      {
        type: "p",
        text: "Our Pricing page keeps the plan table current, and Trust & cost covers how to estimate usage before you automate. For keeping routines inside your budget, see Routines. If you haven’t set up a Bot yet, start with Getting started.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. Grok Bot vs Grok vs Grok Build
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-vs-grok-vs-grok-build",
    title: "Grok Bot vs Grok vs Grok Build: Which Does What",
    seoTitle: "Grok Bot vs Grok vs Grok Build: Which One Do You Need?",
    description:
      "Grok is the chat assistant, Grok Bot is AI teammates with a cloud computer, and Grok Build is the coding app. Here is how they differ and connect.",
    ogTitle: "Grok Bot vs Grok vs Grok Build",
    ogDescription: "Chat assistant, AI teammates, coding app: what each does and where they overlap.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Explainer",
    group: "start",
    related: [
      { href: "/compare", label: "Compare" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/routines", label: "Routines" },
      { href: "/glossary", label: "Glossary" },
    ],
    blocks: [
      {
        type: "p",
        text: "On November 30, 2026, Cursor was renamed Grok Build. That left SpaceXSI with three products that share a name and, on The X Subscription, a usage pool. They do different jobs.",
      },
      {
        type: "p",
        text: "The renaming announcement set out the lineup in one line each: Grok is the general chat assistant, Grok Build is the coding app for developers and enterprise teams, and Grok Bot is AI teammates for general knowledge work. The lineup also includes Grok API (voice, image and more) and Grok Origin (an agent-first code repository), which this post doesn’t cover.",
      },
      { type: "h2", text: "The three products side by side" },
      {
        type: "table",
        headers: ["", "Grok", "Grok Bot", "Grok Build"],
        rows: [
          ["What it is", "General chat assistant", "AI teammates for knowledge work", "Coding app and agents"],
          ["Main work", "Chat, voice, image and video generation", "Multi-step work across apps, sites and files", "Writing, reviewing and shipping code"],
          ["Where it runs", "grok.com, the Grok apps, the Grok tab on X", "A persistent cloud computer per user", "Your machine, cloud agents, or cloud VMs"],
          ["Where you use it", "Web, iOS and Android", "Desktop (macOS, Windows, Linux), iOS, Android, Slack, Microsoft Teams, X Chat", "Desktop app, terminal (TUI), web, mobile remote control"],
          ["Work that starts without you", "Automations (schedule or email)", "Routines (schedule or events)", "Agents you tag with @Build in Slack, GitHub, Linear and other apps"],
          ["Lowest plan", "Free", "Premium", "Free (starter allowance)"],
        ],
      },
      {
        type: "p",
        text: "The plan row comes from The X Subscription announcement: Free includes daily Grok access and a starter allowance for the coding agents, while Grok Bot starts at Premium.",
      },
      {
        type: "h2",
        text: "Grok: the chat assistant, now with Automations",
        href: `${NEWS}/grok-automations`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Grok is where you ask, talk and create. The X Subscription announcement describes it as chat, voice, and image and video generation.",
      },
      {
        type: "p",
        text: "Grok also has Automations: you describe a job once, and Grok runs it on a schedule or when an email matches your filters, then reports back by email, app notification, both, or neither. Every run is a full conversation saved to run history. According to the announcement, scheduled Automations are available to everyone, and email triggers are included with SuperGrok.",
      },
      {
        type: "p",
        text: "What Grok does not have is the thing that defines Grok Bot: its own cloud computer with a browser, files and sign-ins that persist between tasks.",
      },
      {
        type: "h2",
        text: "Grok Bot: teammates with a computer",
        href: `${DOCS}/grok-bot/how-grok-bot-works`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "A Bot works in your connected apps and on a persistent cloud computer, so it keeps going when your laptop is closed. The how-it-works documentation follows one request from start to finish: the Bot checks its memory, finds a receipt in Gmail, signs in to a site and buys a pass using Vault, stops to ask before emailing finance, then logs the expense in Google Drive.",
      },
      {
        type: "ul",
        items: [
          "Memory per Bot, so each role builds up what it knows about its job.",
          "Vault, 1Password and Secure Forms for logins and cards, filled in without the Bot seeing them.",
          "Auto Review and Ask first rules, which stop sensitive actions for your approval.",
          "Routines on a schedule or triggered by events such as a Slack message or an email to the Bot.",
          "Team Bots that a whole team shares, in Grok Bot, Slack, Microsoft Teams and meetings.",
        ],
      },
      {
        type: "h2",
        text: "Grok Build: the coding app",
        href: `${NEWS}/cursor-is-now-grok-build`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Grok Build is Cursor under a new name. The announcement says the core app experience is unchanged: the IDE, agent sessions and third-party models work as before. The release also rewrote the Agents Window, which SpaceXSI says loads faster, uses less memory and is 3x more responsive.",
      },
      {
        type: "p",
        text: "New in recent weeks, per the announcement: Projects rebuilt for multiplayer, Apps for deploying what you build to a shareable URL, an Agents SDK, computer use on your machine or cloud VMs, and agents over SSH that keep working with your laptop closed. The Grok Build TUI is the terminal companion, with third-party model support, workflows that split large tasks across many agents, dynamic memory and agent-to-agent messaging.",
      },
      {
        type: "p",
        text: "If you tag @Cursor in Slack, GitHub, Linear, Jira or other apps, switch to @Build from December 7. Command-line and API automations keep working as written.",
      },
      { type: "h2", text: "Where they overlap, and where they don’t" },
      {
        type: "p",
        text: "Some features sound alike across the three. The difference is usually where the work runs and what it can touch.",
      },
      {
        type: "table",
        headers: ["Feature", "Grok", "Grok Bot", "Grok Build"],
        rows: [
          ["Work that starts without you", "Automations: schedules and email triggers", "Routines: schedules plus event triggers from Slack, GitHub, Gmail, webhooks and more", "Agents you tag with @Build in other apps"],
          ["Using a computer", "No persistent computer", "Shared cloud computer with browser, terminal and files", "Computer use to drive desktop apps and check UI work"],
          ["Memory", "Not covered in the sources used here", "Per-Bot memory plus shared facts about you", "Dynamic memory in the TUI that carries across sessions"],
          ["Working with a team", "Not covered in the sources used here", "Team Bots in Slack, Microsoft Teams and meetings", "Multiplayer Projects with shared context"],
        ],
      },
      {
        type: "h2",
        text: "How they connect",
        href: `${DOCS}/grok-bot/teams-and-enterprises`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Grok Bot can hand coding work to cloud agents, which the Grok Bot docs still call Cursor Cloud Agents. They run on separate computers under your existing cloud agent controls, and admins can turn off spawning. When a cloud agent finishes, the Bot copies the images, videos and files from its final report and attaches them to its reply.",
      },
      {
        type: "p",
        text: "SpaceXSI’s own Team Bots post gives an example. Its Engineering Team Bot works from a project’s Slack channel, triages bug reports, creates tickets and launches cloud agents for well-defined fixes. Billing ties the three together too: on The X Subscription, Grok, Grok Bot and Grok Build draw on one weekly pool per seat.",
      },
      { type: "h2", text: "Which one should you use?" },
      {
        type: "p",
        text: "Our rule of thumb, not an official one:",
      },
      {
        type: "ul",
        items: [
          "A question, a draft, an image, or a morning digest by email: Grok, with an Automation if it repeats.",
          "Work that spans several apps and websites, needs sign-ins, or should run unattended with approvals: Grok Bot.",
          "Code in a repository, from a quick fix to a migration: Grok Build.",
          "A team process that ends in code, such as bug triage: a Grok Bot that hands the fix to a Grok Build cloud agent.",
        ],
      },
      {
        type: "p",
        text: "If you are weighing Grok Bot against products from other companies, compare the same criteria (where work runs, how approvals work, what it costs per week) against each product’s own documentation.",
      },
      { type: "h2", text: "Where to go next" },
      {
        type: "p",
        text: "See How it works for a fuller tour of Grok Bot, and Compare for our side-by-side criteria. If the terms are new, the Glossary defines Bots, routines, skills and Team Bots. For recurring work in Grok Bot, read Routines.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. Cloud computer
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-cloud-computer",
    title: "How Grok Bot’s Cloud Computer Works",
    seoTitle: "How Grok Bot’s Cloud Computer Works (and What It Shares)",
    description:
      "Every Grok Bot user gets a persistent cloud computer that all their Bots share. How it works, what persists, how to recover it, and the security caveats.",
    ogTitle: "How Grok Bot’s Cloud Computer Works",
    ogDescription: "One persistent computer per user, shared by all your Bots. What that means in practice.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Explainer",
    group: "workflow",
    related: [
      { href: "/how-it-works", label: "How it works" },
      { href: "/security", label: "Security" },
      { href: "/troubleshooting", label: "Troubleshooting" },
      { href: "/trust-and-cost", label: "Trust & cost" },
    ],
    blocks: [
      {
        type: "p",
        text: "The biggest difference between Grok Bot and a chat assistant is the computer. Your Bots work from a persistent cloud computer with a browser, a command line and a filesystem, and work continues while your laptop is closed.",
      },
      {
        type: "p",
        text: "That computer explains much of what Bots can do, and most of the security advice around them. This post covers how it works, what survives, how to fix it, and what to be careful with.",
      },
      {
        type: "h2",
        text: "What the computer is",
        href: `${DOCS}/grok-bot/teams-and-enterprises`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Each user gets one dedicated cloud computer. The teams and enterprises documentation describes it as a Firecracker microVM, a micro virtual machine with its own kernel, memory and virtual devices, and hardware-level separation from other users. One user cannot reach another user’s computer.",
      },
      {
        type: "p",
        text: "The desktop and mobile apps are thin clients for chat, review and approvals. The work itself runs on the cloud computer, which is why closing the app, your laptop or your phone does not stop a task or routine.",
      },
      {
        type: "h2",
        text: "One computer, shared by all your Bots",
        href: `${DOCS}/grok-bot/computer-and-apps`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "The computer belongs to your user account, not to any one Bot. Every Bot you run uses it:",
      },
      {
        type: "ul",
        items: [
          "Browser cookies and signed-in sessions are shared.",
          "Files are visible to every Bot.",
          "Command-line credentials are shared.",
          "One Bot can continue from work another Bot saved.",
        ],
      },
      {
        type: "p",
        text: "Each Bot gets its own screen, so several Bots can use the browser and desktop at the same time. One Bot runs one computer-use task on its screen at a time. The documentation is direct about the limit: the screens are separate work surfaces, not separate security boundaries.",
      },
      {
        type: "p",
        text: "You can watch any of it. Click the computer preview in the right-hand panel of a conversation to see clicks, typing, navigation and status as they happen.",
      },
      { type: "h2", text: "Apps first, browser second" },
      {
        type: "p",
        text: "When a service has a connected app, the Bot works through it instead of clicking through the website, which the docs describe as more reliable. The browser is for services without an app, or for visual workflows an app doesn’t expose. When a Bot reaches a sign-in page for a site that has an app, it uses the app or offers its Connect card first.",
      },
      {
        type: "p",
        text: "App logins stay off the computer. OAuth tokens are held on the connector backend, and the Bot calls tools without receiving them. Connected apps are account-wide, so every Bot you run can use them.",
      },
      {
        type: "h2",
        text: "Signing in without the Bot seeing your password",
        href: `${DOCS}/grok-bot/how-grok-bot-works`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "When a site asks for a password, the Bot looks in Vault first, then a connected password manager such as 1Password, then asks you with a Secure Form. Whichever it uses, the login goes straight into the page and the Bot never sees it. API keys go through a secure secret card that stays out of the chat.",
      },
      {
        type: "p",
        text: "Some steps need a person: single sign-on, a passkey, a CAPTCHA the Bot couldn’t get past, an approval on another device, a bank card check, or a site that requires a human. For those, choose Open computer, then Take control, finish only the blocked step, and tell the Bot to continue.",
      },
      {
        type: "p",
        text: "Browser sessions persist, so you usually sign in once. Because the browser is shared, a sign-in for one Bot is available to all your Bots.",
      },
      {
        type: "h2",
        text: "Files and the /workspace folder",
        href: `${DOCS}/grok-bot/files-and-results`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "The computer has a shared workspace at /workspace. Keep durable project files there in clearly named folders, because every Bot can read what another saves. Files, browser state and supported sign-ins survive normal updates and recovery.",
      },
      {
        type: "p",
        text: "Some things are replaceable: temporary directories, manually installed packages, and project folders such as node_modules or a Python virtual environment. Reinstall those after an update, Recover or Reset. Conversations are stored outside the computer, so even rm -rf on the computer does not delete chats.",
      },
      {
        type: "p",
        text: "In the desktop app you can attach up to 20 files per message: images up to 25 MB each (200 MB per message), documents and audio up to 250 MB each, and video up to 1 GB each. When the computer is nearly full, the Bot names the biggest files and offers to delete them; nothing is deleted unless you say yes.",
      },
      {
        type: "h2",
        text: "Update, Recover or Reset",
        href: `${DOCS}/grok-bot/computer-and-apps`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Computer controls are under Settings → Computer. The three actions differ in what they keep:",
      },
      {
        type: "table",
        headers: ["Action", "What it does", "What it removes"],
        rows: [
          ["Update", "Moves the computer to the latest version. Some updates only refresh Grok Bot’s software; others replace the whole computer.", "Software update: nothing. Computer update: installed apps and packages."],
          ["Recover", "Saves what it can, then builds a new computer from your saved data. Running work is interrupted.", "Installed apps and packages, and very recent changes if the computer couldn’t be reached."],
          ["Reset", "Builds a new computer from your last saved data. Running work is interrupted.", "Installed apps and packages, and very recent changes if the computer couldn’t be reached."],
        ],
      },
      {
        type: "p",
        text: "When the computer is unreachable, the documentation’s order is: wait and Retry, fully quit and reopen the app, Update if offered, Recover, and only then Reset. Don’t start a second Update or Reset while one is running. If Bots recently disappeared or saving failed, contact support before you Recover or Reset.",
      },
      { type: "h2", text: "Your own laptop is separate" },
      {
        type: "p",
        text: "The cloud computer is not the Mac or Windows machine in front of you. A Bot runs commands on your local computer only when that capability is on and you approve it. The default policy is Ask every time, with Always allow and Never allow as the alternatives, and it is separate from the approvals for cloud work.",
      },
      { type: "h2", text: "Security caveats" },
      {
        type: "p",
        text: "Most risk with the cloud computer comes from the fact that it is shared. These points come from the security and computer documentation:",
      },
      {
        type: "ul",
        items: [
          "Treat anything on the computer as available to all your Bots. A login or file you add for one Bot is usable by the others, including cards saved in Vault.",
          "Deleting a Bot does not clean the computer. Files and sign-ins aren’t isolated per Bot and can remain; remove them separately.",
          "Auto Review lowers the risk from harmful content, such as hidden instructions on a web page, but the docs say it does not remove it. Keep Ask first rules on anything you can’t undo.",
          "Blocking an app doesn’t block that service’s website. Closing the browser route takes Network Controls, which are Enterprise only; teams without a network policy default to allow-all.",
          "On Enterprise, Allow sudo on Bot computers lets Bots run commands as root and is on by default.",
          "A Team Bot in Slack channels, threads and group chats uses one computer of its own; in your private chat or Slack DM it usually works on your computer.",
        ],
      },
      {
        type: "p",
        text: "When one workload needs its own computer and its own credentials, the teams documentation’s answer is to give it its own user account, not just its own Bot.",
      },
      {
        type: "h2",
        text: "For admins: managing member computers",
        href: `${DOCS}/grok-bot/computers`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "On Enterprise, Manage Member Computers and Data lets admins recreate or terminate computers for many members at once, delete computers with their data, or delete all of a member’s Grok Bot data. Recreate and Terminate both keep the member’s durable disk, so synced Bots, files and logins come back.",
      },
      {
        type: "p",
        text: "Retention Period for Computers can delete a member’s computer after 30 to 365 days with no messages to any of their Bots. It only deletes a computer that is asleep, so it never interrupts a Bot that is working.",
      },
      { type: "h2", text: "Habits that keep it tidy" },
      {
        type: "ul",
        items: [
          "Sign out of sites a Bot no longer needs.",
          "Delete sensitive temporary files when a task is done.",
          "Put final results in the conversation or a clear link, not only in /workspace.",
          "Ask for evidence you can check: source links, screenshots, timestamps and a list of anything the Bot couldn’t verify.",
        ],
      },
      { type: "h2", text: "Where to go next" },
      {
        type: "p",
        text: "How it works covers the rest of the architecture. Security goes deeper on approvals and network controls, and Trust & cost on what to keep behind approval. If the computer won’t reconnect, see Troubleshooting.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. Memory
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-memory",
    title: "How Grok Bot Memory Works",
    seoTitle: "How Grok Bot Memory Works: What Bots Remember and Forget",
    description:
      "What a Grok Bot remembers, how personal and Team Bot memory differ, and how to see, correct or delete what a Bot has saved about you.",
    ogTitle: "How Grok Bot Memory Works",
    ogDescription: "Per-Bot memory, shared facts, Team Bot learnings, and how to make a Bot forget.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Explainer",
    group: "workflow",
    related: [
      { href: "/how-it-works", label: "How it works" },
      { href: "/team-bots", label: "Team Bots" },
      { href: "/security", label: "Security" },
      { href: "/glossary", label: "Glossary" },
    ],
    blocks: [
      {
        type: "p",
        text: "A Bot is meant to keep a role over time, so you don’t have to explain your preferences in every chat. Memory is how it does that. It is also the part of Grok Bot people most often misunderstand.",
      },
      {
        type: "p",
        text: "This post explains what a Bot saves, how memory is split between Bots and between teammates, and how to check, fix or remove what it knows.",
      },
      {
        type: "h2",
        text: "What a Bot saves",
        href: `${DOCS}/grok-bot/bots`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "According to the documentation, a Bot keeps stable preferences, important facts and summaries of its work. That lets it hold a role without replaying every earlier message. It saves lasting things such as:",
      },
      {
        type: "ul",
        items: [
          "How you like to work, and your preferences.",
          "Rules you ask it to keep, like “Always ask before you send an email.”",
          "Facts about you, such as your name and time zone.",
          "A dated log of what it has worked on with you.",
        ],
      },
      {
        type: "p",
        text: "Logins, cards and contact details such as addresses and phone numbers don’t belong in memory. They go in Vault. The release notes for 1.1.0 to 1.3.0 describe card numbers, expiry dates and security codes being stripped from memories, but that is a safety net, not a reason to paste them.",
      },
      {
        type: "p",
        text: "The 1.2.3 release notes add some detail on structure: the Bot keeps separate memories for people and organisations, your profile, your standing instructions, and your projects.",
      },
      { type: "h2", text: "When it saves something" },
      {
        type: "p",
        text: "A Bot decides on its own what is worth keeping. It doesn’t ask first. It often mentions a save in its reply, but not every save appears in the chat. If you want to be sure, say so directly: “Remember that I’m out every Friday.”",
      },
      {
        type: "h2",
        text: "Each Bot has its own memory",
        href: `${DOCS}/grok-bot/how-grok-bot-works`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Memory belongs to the Bot, not to your account. A few facts about you, such as your name and time zone, are shared by all your Bots. Everything else stays with the Bot that learned it.",
      },
      {
        type: "p",
        text: "The how-it-works documentation gives an example. Tell any Bot your time zone, and all your Bots know it. Tell your expenses Bot where receipts go, and only that Bot knows it. Its memory might hold a rule to use the work card for conferences and a log entry for last year’s 2-day pass.",
      },
      {
        type: "p",
        text: "SpaceXSI explained the reasoning in its September 3 design post. A legal Bot may need the history of a dispute and a finance Bot years of records; combining them would make it harder to give each Bot what is relevant. So tools and skills live at the account level, while memory and routines belong to the Bot.",
      },
      { type: "h2", text: "Across chats, calls and group chats" },
      {
        type: "ul",
        items: [
          "What a Bot saves in one chat, it remembers in all your chats with it.",
          "In a voice chat, it can draw on your earlier calls and recent chat. After you hang up, you can ask about the call in chat.",
          "In a group chat, your Bot can use what you told it privately. Tell it if something should stay out. Each Bot in the group keeps its own memory, but everyone can read what your Bot says.",
          "Context can also move between Bots through shared files, group messages and direct handoffs, because they share one computer.",
        ],
      },
      {
        type: "h2",
        text: "How to see, correct or forget a memory",
        href: `${DOCS}/grok-bot/bots`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "There is no memory screen for a personal Bot. You manage memory by asking:",
      },
      {
        type: "ul",
        items: [
          "To see it: “What do you remember about me?”",
          "To correct it: “That’s out of date. I moved to Denver.”",
          "To remove it: “Forget that I’m on the launch team.”",
        ],
      },
      {
        type: "p",
        text: "If a fact all your Bots share is wrong, tell any Bot the right version. To remove a shared fact completely, ask the Bot that saved it.",
      },
      { type: "h2", text: "What resets or deletes memory" },
      {
        type: "table",
        headers: ["What you do", "What happens to memory"],
        rows: [
          ["Reset a conversation", "Memory is kept, along with files, routines and settings."],
          ["Hide a Bot from the sidebar", "Memory is kept."],
          ["Delete a Bot", "That Bot’s memory is deleted, including shared facts it saved for your other Bots."],
          ["Delete your account", "All your Bots’ memory is deleted."],
        ],
      },
      {
        type: "p",
        text: "Two related cases. When you share a Bot as a template, the templates guide says the Bot leaves out personal or internal memories by default; check View Details before you publish. And on the Enterprise plan, an admin can set a retention period of 60 to 365 days that deletes Bots nobody has messaged, memories included, after an email warning to the owner 30 days before.",
      },
      {
        type: "h2",
        text: "Team Bot memory",
        href: `${DOCS}/grok-bot/team-bots`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "A Team Bot learns from everyone who works with it: the team’s decisions, preferences and better ways of doing a task. Team memory applies to everyone, so one person’s lesson changes the Bot for the whole team.",
      },
      {
        type: "p",
        text: "That is why learning has a reviewer. When a Collaborator teaches the Bot something for the team, it saves a suggestion. The owner or a Manager opens the Bot’s details, chooses Review learnings, and approves or rejects each item under To review. Approved items appear under Recently learned. Changes the owner or a Manager make themselves apply right away.",
      },
      {
        type: "p",
        text: "What the Bot learns about you personally stays in your own chats. A teammate’s Team Bot doesn’t get the facts your own Bots share about you. Since 1.3.0, in a conversation several people can read, the Bot refuses to save or forget notes meant for only one person.",
      },
      {
        type: "p",
        text: "SpaceXSI’s Data Bot post gives a concrete example of shared memory: the Bot might learn which teammate owns a pipeline, or that an earlier drop in a metric turned out to be a regional holiday. Its Managers review those proposed additions before everyone gets them.",
      },
      { type: "h2", text: "What memory is not" },
      {
        type: "p",
        text: "The documentation is clear that memory is not a source of truth. Facts go out of date, so for prices, budgets and other numbers that change, ask the Bot to look them up again. For consequential decisions, ask it to cite or reopen the current data.",
      },
      {
        type: "p",
        text: "Memory is also not a safety control. Auto Review does not review memory writes, according to the security documentation, so a rule like “never email clients” belongs in an Ask first rule, not only in memory.",
      },
      {
        type: "h2",
        text: "Bringing memory from another assistant",
        href: `${DOCS}/grok-bot/settings-and-notifications`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "You can import what another AI assistant knows about you. In Settings → General, choose Start import, copy the prompt into a chat with your other assistant, paste its answer back, and choose Add to memory. Grok Bot sends the import to your primary Bot. The mobile apps offer the same thing as Import Memory.",
      },
      { type: "h2", text: "Our advice" },
      {
        type: "ul",
        items: [
          "Ask a Bot to remember rules that last; put one-off details in the message.",
          "Every few weeks, ask “What do you remember about me?” and correct anything stale.",
          "Keep sensitive personal details out of Team Bot chats in shared channels.",
          "Back every important boundary with an approval rule, not memory alone.",
        ],
      },
      { type: "h2", text: "Where to go next" },
      {
        type: "p",
        text: "How it works shows memory alongside apps, the computer and approvals. Team Bots covers roles and reviewing what a shared Bot learns. Security explains what Auto Review checks, and the Glossary defines the terms used here.",
      },
    ],
  },
];
