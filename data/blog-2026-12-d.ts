import type { BlogPost } from "./blog";

const DATE = "2026-12-08";

const DOCS = "https://docs.grok.com";

/** December 2026 batch D: data analysts, voice and meetings, usage and cost, security, comparison checklist. */
export const BLOG_DEC_D: BlogPost[] = [
  // ---------------------------------------------------------------------------
  // 1. Data analysts
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-for-data-analysts",
    title: "Grok Bot for Data Analysts: Warehouse Questions, Routines and Pages",
    seoTitle: "Grok Bot for Data Analysts: Warehouse, Routines and Pages",
    description:
      "How data teams use Grok Bot: a shared Data Bot with read-only warehouse access, team skills, reviewed memory, scheduled reports and Pages dashboards.",
    ogTitle: "Grok Bot for Data Analysts",
    ogDescription: "Skills, read-only warehouse access, reviewed memory, routines and Pages for data teams.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Data",
    group: "role",
    related: [
      { href: "/team-bots", label: "Team Bots" },
      { href: "/pages", label: "Pages" },
      { href: "/routines", label: "Routines" },
      { href: "/plugins", label: "Plugins" },
    ],
    blocks: [
      {
        type: "p",
        text: "Most data teams have the same problem. The questions are endless, many of them are small, and each one still needs someone who knows which table to trust.",
      },
      {
        type: "p",
        text: "Grok Bot’s answer is not a chatbot bolted onto a warehouse. It is a Bot that the data team teaches, shares with everyone else, and keeps improving. This guide walks through how SpaceXSI describes its own Data Bot, which connectors matter, and how to set one up without giving away more access than you mean to.",
      },
      {
        type: "h2",
        text: "What SpaceXSI’s Data Bot shows",
        href: "https://grok.com/news/data-bot",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "In its November 2 post, SpaceXSI describes Data Bot as a Team Bot its data science team has taught how the team works. It can query the warehouse, run analyses, and return results in the form each person prefers.",
      },
      {
        type: "p",
        text: "The examples are specific. A product manager asks questions in chat and gets a concise headline with a chart. A lifecycle marketer gives it a Braze campaign ID and asks what recipients did afterward. A revenue lead uses it to track weekly progress against targets and turn results into charts for presentations.",
      },
      {
        type: "p",
        text: "SpaceXSI estimates Data Bot handled about 70 hours of work in one week that would otherwise have landed on the data science team. The same post is clear that the team still handles complex analyses that need more judgment.",
      },
      {
        type: "h2",
        text: "Teach it with skills, not long prompts",
        href: "https://grok.com/news/data-bot",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Data Bot works because the data team wrote down what it already knows. The post groups those skills into four areas:",
      },
      {
        type: "ul",
        items: [
          "Metrics and analysis: definitions for core metrics, the source tables and query logic behind them, and how to investigate a spike or drop by segment or region before blaming a product change.",
          "Experiments: A/B test setup, power analyses, exposure balance and sample bias checks, rollouts, and readouts.",
          "Charts and dashboards: visualization rules (line charts for trends, horizontal bars for categories), the team’s chart themes, and how to turn a chart in chat into a Databricks or Hex dashboard.",
          "Data engineering: conventions for dbt models, pipeline alerts, and analytics event logging.",
        ],
      },
      {
        type: "p",
        text: "The September Team Bots announcement adds that the analytics team gave Data Bot an existing library of skills for working with more than 45,000 tables. You do not need that scale to start. Our advice: write one skill for your three most-asked metrics, with the exact table, the filter rules and the usual traps, and test it before you write the next one.",
      },
      {
        type: "h2",
        text: "Connect the data: warehouse and BI connectors",
        href: `${DOCS}/grok-bot/computer-and-apps`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "The Grok Bot docs describe several data connectors in detail. The ones most analysts will care about:",
      },
      {
        type: "table",
        headers: ["Connector", "What the docs say"],
        rows: [
          [
            "Google BigQuery",
            "The Bot queries the datasets the connected Google account can read. A team admin can enter the team’s own Google OAuth client ID and secret so members sign in under that client.",
          ],
          [
            "Databricks Genie",
            "A team admin sets it up first. Each member then signs in with their own Databricks account, and the Bot asks Genie questions in natural language against the data that account can query.",
          ],
          [
            "Microsoft Power BI",
            "Connects with a work or school Microsoft account. The Bot can list workspaces, reports and datasets, and render a report or page as images. Every Power BI tool only reads.",
          ],
        ],
      },
      {
        type: "p",
        text: "The plugin directory also lists Hex, Snowflake, dbt Labs, Statsig, Mixpanel, Amplitude, PostHog and Datadog, among others. Some of those listings describe themselves as connecting to Grok Build (formerly Cursor) rather than Grok Bot, so check each listing before you plan around it.",
      },
      {
        type: "h2",
        text: "Keep warehouse access read-only",
        href: "https://grok.com/news/team-bots",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "SpaceXSI’s Team Bots post says Data Bot uses shared, read-only credentials to query approved tables in Databricks. That is the pattern to copy.",
      },
      {
        type: "p",
        text: "A Team Bot uses the apps and secrets its owner added, and the docs warn that a shared connector lets anyone who talks to the Bot act as that account. So the account you share should be one you are comfortable with every colleague using. In practice that means a service account limited to approved schemas, with no write grants.",
      },
      {
        type: "h2",
        text: "Memory with a reviewer",
        href: `${DOCS}/grok-bot/team-bots`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Data Bot learns from use: which teammate owns a pipeline, or that a past drop in a metric was a regional holiday. On a Team Bot, a Collaborator’s lesson for the team becomes a suggestion, and the owner or a Manager approves or rejects it.",
      },
      {
        type: "p",
        text: "For a data team this is the most important control after access. One wrong metric definition, approved into shared memory, would show up in everyone’s answers. Add a second Manager so suggestions do not wait on one person, and treat the review queue like a code review.",
      },
      {
        type: "h2",
        text: "Scheduled reporting with routines",
        href: `${DOCS}/grok-bot/skills-routines-and-automations`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "The Data Bot post describes teams adding it to Slack channels and asking it to track a metric and post weekly updates. In Grok Bot, that is a routine: a job that runs on a schedule or when something happens in a connected app.",
      },
      {
        type: "ul",
        items: [
          "“Every Monday at 9am, post last week’s signups, trials and conversions in #growth, with a one-line note on anything that moved more than usual.”",
          "“When someone in #data-requests mentions you, answer from the approved tables and link the query you ran.”",
          "“On the first of the month, refresh the retention page and tell me which cohort changed most.”",
        ],
      },
      {
        type: "p",
        text: "Each run spends usage. The docs warn that an hourly schedule or a Slack trigger on a busy channel can use a week of usage in a day. Start weekly, and include a rule for what the Bot should do when the data is missing or stale.",
      },
      {
        type: "h2",
        text: "Pages for dashboards people actually open",
        href: `${DOCS}/grok-bot/files-and-results#pages`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "A page is something a Bot builds for you to read, such as a report, a dashboard or a tracker. It can hold text, tables, charts, and controls like filters. You ask for one in chat, for example: “Build a dashboard of signups, trials, and conversions for the last 30 days.” A routine can also create or update a page.",
      },
      {
        type: "p",
        text: "The Grok Bot 1.7.0 release notes (December 3) add that Pages can pull live data from connected apps, that each person who opens a page sees their own data from their own connected apps, and that pages can have buttons that run a Bot’s routines. The docs note that Pages is rolling out gradually and is not available on Enterprise teams yet.",
      },
      {
        type: "h2",
        text: "Where the analyst still matters",
        href: "https://grok.com/guides/bot/grok-bot-for-pms",
        badge: "OFFICIAL",
      },
      {
        type: "quote",
        text: "I don't look at this as displacing a traditional data science or data analytics team. We still have many hard, ambiguous questions that need to be answered with high degrees of taste and interpretation. — Kevin Niparko, Grok Bot for PMs",
      },
      {
        type: "p",
        text: "That matches how we would set expectations. A Data Bot is good for tactical questions, refreshes and repeatable cuts. The analyst’s job shifts toward writing the skills, reviewing memory, and taking the ambiguous work. Check a sample of its answers against your own queries every week until you trust the pattern.",
      },
      {
        type: "h2",
        text: "Where to go next",
      },
      {
        type: "ul",
        items: [
          "Team Bots (/team-bots): roles, shared memory review and whose apps a shared Bot uses.",
          "Pages (/pages): what a Bot-built page can hold and how sharing works.",
          "Routines (/routines): schedules, event triggers and keeping usage under control.",
          "Plugins (/plugins): browse data connectors and check which product each one targets.",
          "Marketing Analyst on the Marketplace (/bots/marketing-analyst): a community Bot for performance reporting you can study as a template.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. Voice and meetings
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-voice-and-meetings",
    title: "Grok Bot Voice and Meeting Capabilities: Dictation, Calls and Notes",
    seoTitle: "Grok Bot Voice and Meetings: Dictation, Calls and Notes",
    description:
      "Every way to use voice with Grok Bot: dictation, voice memos, live voice chat, Siri shortcuts, US phone calls, and Bots that join Meet, Zoom and Teams calls.",
    ogTitle: "Grok Bot Voice and Meetings",
    ogDescription: "Dictation, voice chat, phone calls and meeting notes, with plan availability and controls.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Voice",
    group: "workflow",
    related: [
      { href: "/features", label: "Features" },
      { href: "/pricing", label: "Pricing" },
      { href: "/team-bots", label: "Team Bots" },
      { href: "/changelog", label: "Changelog" },
    ],
    blocks: [
      {
        type: "p",
        text: "Voice in Grok Bot is not one feature. It is a ladder: a dictated message, a voice memo back, a live conversation, a phone call the Bot makes for you, and a Bot that sits in your meetings.",
      },
      {
        type: "p",
        text: "Each rung has its own controls and its own limits. This guide covers them in order, with what the docs say and where we would be careful.",
      },
      {
        type: "h2",
        text: "Dictation and voice memos",
        href: `${DOCS}/grok-bot/chat-and-collaboration`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Dictation turns speech into text in the composer. You read it, edit it, and send it like any other message, and the Bot replies in text. On desktop, choose Start voice input or press Cmd/Ctrl+D while the prompt is focused. On iPhone and Android, use Start dictation.",
      },
      {
        type: "p",
        text: "It also works the other way. A Bot can reply with a voice memo, which you can play, pause, and expand to read the transcript. In the official voice guide, designer John Bai notes that people asking their Bots to send voice memos back saw surprising adoption.",
      },
      {
        type: "h2",
        text: "Live voice chat with one Bot",
        href: `${DOCS}/grok-bot/chat-and-collaboration#start-a-voice-chat`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "A voice chat is a live spoken conversation with one Bot. It answers out loud and keeps listening until you hang up. It works in the desktop and phone apps. Leave the composer empty and choose Start voice chat, the waveform button.",
      },
      {
        type: "ul",
        items: [
          "During a call you can mute, hang up, or show the transcript. In a call with your own Bot you can change the voice, speed and language, or let it auto-detect the language.",
          "Voice chat works with one Bot at a time, not in group chats. On desktop you can also voice chat with a teammate’s Team Bot from your own chat with it.",
          "Only one voice chat runs at a time. You can open other chats while it runs.",
          "When the call ends, the conversation gets a Voice chat card with the call’s length and full transcript. If the call left work to do, the Bot may follow up in chat.",
        ],
      },
      {
        type: "p",
        text: "Recent release notes keep refining this. Grok Bot 1.6.0 (December 1) says a request on a call to leave text, code or a draft in the chat is written into the chat and only confirmed aloud. Version 1.7.0 (December 3) says a pause of up to five seconds keeps what you say in one bubble.",
      },
      {
        type: "h2",
        text: "Voice on iPhone: Siri, shortcuts and the Action Button",
        href: `${DOCS}/grok-bot/mobile`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Grok Bot adds shortcuts you can run from Siri, Spotlight or the Shortcuts app: List Bots, Send Message, Start Dictation and Start Voice Chat. Start Dictation lets you dictate to a Bot without opening the app while your iPhone is unlocked, with a Live Activity showing progress.",
      },
      {
        type: "p",
        text: "On an iPhone with an Action Button, you can map it to Grok Bot > Start Voice Chat and press it to talk to a Bot. Press it again to hang up. The voice guide also describes using Bots from CarPlay and Tesla, where the screen becomes optional.",
      },
      {
        type: "h2",
        text: "Phone calls a Bot makes for you",
        href: `${DOCS}/grok-bot/chat-and-collaboration#have-a-bot-make-a-phone-call`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "A Bot can call a business for you, for example to book a table or ask about an order, and tell you how it went. Phone calls are available in the US only, from the desktop and phone apps.",
      },
      {
        type: "ul",
        items: [
          "The first time, you agree to calling terms, including that you will only call US businesses and people who have consented to hear from you.",
          "Before each call, the Bot shows who it will call, and you choose Call or Cancel.",
          "While the call runs, the card shows status and a live transcript. You can end the call, or take over when Take over shows.",
          "If the other side asks something the Bot cannot answer, a card asks you, with a time limit.",
          "Afterward you can read the transcript and play the recording.",
        ],
      },
      {
        type: "p",
        text: "The docs state that phone calls a Bot makes are not used to train SpaceXSI’s models, whatever your privacy settings. Our advice: start with low-stakes calls such as opening hours or order status, and read the transcript of the first few before you hand over anything that commits money.",
      },
      {
        type: "h2",
        text: "Bots in your meetings",
        href: `${DOCS}/grok-bot/meetings`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "A Bot can join Google Meet, Zoom or Microsoft Teams calls. It listens, takes notes, answers questions in the meeting chat, and sends you a summary and action items when the call ends. The meetings doc says Meetings are available on Team, Enterprise, Ultra and Super plans, and that Enterprise admins can turn Meetings on in settings.",
      },
      {
        type: "p",
        text: "To add one, paste the meeting link into your chat with the Bot and ask it to join and take notes. Approve the card, and the host admits the Bot when the meeting starts. It joins under a name ending in “- transcribing”, so other attendees can see what it is.",
      },
      {
        type: "table",
        headers: ["Control", "What it does"],
        rows: [
          ["Disable interactivity", "The Bot keeps listening and taking notes but does not answer in the meeting."],
          ["Cancel", "Removes a scheduled meeting."],
          ["Quit", "Takes the Bot out of a meeting it is joining or attending."],
          ["Routine that joins meetings", "Each run joins only the meetings the routine asks for. A Bot sent by a routine takes notes but does not answer in the meeting chat."],
        ],
      },
      {
        type: "p",
        text: "In the meeting, address the Bot by name in the chat. If someone asks for something the Bot held back, it tells you who asked and offers to send it. It will not share your credentials in a meeting. After the call, it posts a summary and action items, and a longer report on a page if you have Pages.",
      },
      {
        type: "p",
        text: "The 1.1.0 release notes (November 13) add that for large or external calls the Bot joins listen-only and asks whether the meeting is trusted before it takes part.",
      },
      {
        type: "h2",
        text: "Meetings for teams and admins",
        href: `${DOCS}/grok-bot/teams-and-enterprises#meetings`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "A Team Bot can join meetings when its team allows them. On Enterprise plans, admins turn meetings on or off for everyone’s Bots under Bot Capabilities on the team dashboard. When it is off, Bots cannot join or read meetings.",
      },
      {
        type: "p",
        text: "Meetings use the settings of the person who started them. Release notes also say team data retention deletes meeting transcripts and notes older than the team’s limit. Before you rely on notes for anything formal, check your retention setting and tell attendees a Bot is transcribing.",
      },
      {
        type: "h2",
        text: "A sensible way to start",
      },
      {
        type: "ul",
        items: [
          "Week one: dictate requests instead of typing them, and ask for one voice memo summary at the end of the day.",
          "Week two: try a short voice chat to think through a plan, then read the transcript card.",
          "Week three: add a Bot to an internal recurring meeting with interactivity disabled, and compare its action items with your own.",
          "Only then: let it answer in meetings or make outbound calls, with the approval cards in place.",
        ],
      },
      {
        type: "h2",
        text: "Where to go next",
      },
      {
        type: "ul",
        items: [
          "Features (/features): the full list of what a Bot can do.",
          "Pricing (/pricing): which plans include Grok Bot and Meetings.",
          "Team Bots (/team-bots): shared Bots in Slack, Teams and calls.",
          "Changelog (/changelog): voice and meeting changes release by release.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. Usage limits and cost
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-usage-limits-cost-optimization",
    title: "Grok Bot Usage Limits and Cost Optimization: A Practical Guide",
    seoTitle: "Grok Bot Usage Limits and Cost: How to Stay in Control",
    description:
      "How Grok Bot usage works on The X Subscription: the weekly pool, prepaid credit, spending caps and alerts, plus practical ways to make your usage last.",
    ogTitle: "Grok Bot Usage Limits and Cost",
    ogDescription: "Weekly pool, Additional Usage, caps and alerts, and how to make usage last.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Cost",
    group: "start",
    related: [
      { href: "/pricing", label: "Pricing" },
      { href: "/trust-and-cost", label: "Trust & cost" },
      { href: "/routines", label: "Routines" },
      { href: "/troubleshooting", label: "Troubleshooting" },
    ],
    blocks: [
      {
        type: "p",
        text: "Grok Bot does work while you are away. That is the point, and it is also why cost needs a plan. A routine you forgot about keeps running, and a large task can use more than you expected.",
      },
      {
        type: "p",
        text: "This guide explains how usage is measured on The X Subscription, which controls actually stop spending, and the habits we recommend to make a week’s usage last.",
      },
      {
        type: "h2",
        text: "Which plans include Grok Bot",
        href: `${DOCS}/x-subscription/grok-bot`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "The X Subscription launched on October 12, 2026. Grok Bot is included on Premium, Super and Ultra, for individuals and team seats. Free and Plus do not include it.",
      },
      {
        type: "table",
        headers: ["Plan", "Monthly (US list)", "Included usage", "Grok Bot"],
        rows: [
          ["Free", "$0", "Limited", "Not included"],
          ["Plus", "$8", "Base", "Not included"],
          ["Premium", "$30", "4x", "Included"],
          ["Super", "$100", "15x", "Included"],
          ["Ultra", "$200", "50x", "Included"],
        ],
      },
      {
        type: "p",
        text: "Older plans, such as SuperGrok, legacy Grok Build (formerly Cursor) plans, or a linked X Premium+, continue unless you switch. Their billing works differently, with on-demand usage instead of prepaid credit. If you are on one, read the FAQ’s legacy section rather than this guide’s numbers.",
      },
      {
        type: "h2",
        text: "How the weekly pool works",
        href: `${DOCS}/x-subscription/usage-limits`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Each paid seat gets a weekly pool for eligible first-party usage. It is shared across Grok, Grok Bot and Grok Build, not split into separate product quotas. Usage rates vary by product, so different activities draw different amounts.",
      },
      {
        type: "p",
        text: "On self-serve team plans, each paid seat has its own weekly pool. Seats do not share pools, but the team shares a prepaid balance for Additional Usage.",
      },
      {
        type: "p",
        text: "The Grok Bot FAQ adds one detail that matters for planning: the free trial’s credit is measured by agent steps and tokens, not by the number of messages you send. The same logic is worth keeping in mind on a paid plan. A short message that starts a long job costs more than a long message that asks a quick question.",
      },
      {
        type: "h2",
        text: "Four controls, and which one actually stops spending",
        href: `${DOCS}/x-subscription/spending-caps`,
        badge: "OFFICIAL",
      },
      {
        type: "table",
        headers: ["Control", "What it does", "Stops usage?"],
        rows: [
          ["Weekly pool", "Included usage for each paid seat, reset weekly.", "When it runs out, further usage becomes Additional Usage."],
          ["Prepaid balance", "Credit bought with top-ups that pays for Additional Usage.", "Additional Usage stops when it is empty."],
          ["Monthly additional usage limit", "The most paid Additional Usage allowed in a calendar month.", "Yes, even if credit remains."],
          ["Auto Top-up", "Off unless you turn it on. Refills credit below a threshold you choose.", "No. It keeps work going."],
        ],
      },
      {
        type: "p",
        text: "Two points from the docs are easy to miss. Adding prepaid credit does not raise the monthly cap. And spend alerts warn you but do not stop usage. To put a hard stop on paid Additional Usage, set a monthly additional usage limit.",
      },
      {
        type: "h2",
        text: "Prepaid credit and top-ups",
        href: `${DOCS}/x-subscription/prepaid-balance`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Top-ups add prepaid credit. You can buy credit once, or turn on Auto Top-up, which charges your saved payment method when your balance drops below a threshold. Switching to The X Subscription does not turn Auto Top-up on for you.",
      },
      {
        type: "p",
        text: "If Auto Top-up is off, extra usage stops once your weekly usage and your prepaid credit are both used up. Everything lives under Additional usage credits on Billing & invoices at grok.com/dashboard/billing. On team plans, only admins can change automatic top-up settings, and admins can set a team-wide cap, a default per-member cap, and per-member overrides.",
      },
      {
        type: "h2",
        text: "See where usage goes",
        href: `${DOCS}/grok-bot/settings-and-notifications#usage-and-billing`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "In the app, Settings → Usage & billing shows how much weekly usage you have used and when it resets. The Grok Bot usage chart breaks it down By Bot or By source, which is the quickest way to find the Bot or routine that is spending most.",
      },
      {
        type: "p",
        text: "You can also ask your Bot about your plan and usage in your private chat with it. It reports where usage comes from, how much is used, and when it resets. Only the Bot’s owner can ask, and only in a private chat.",
      },
      {
        type: "h2",
        text: "Routines are where usage disappears",
        href: `${DOCS}/grok-bot/skills-routines-and-automations#routines-and-usage`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Each routine run spends usage. The docs warn that an hourly schedule, a short interval, or a Slack trigger on a busy channel can use a week of usage in a day. A routine that never runs spends nothing, but Test does, because it performs the work.",
      },
      {
        type: "p",
        text: "The docs’ own order of fixes is the right one: pause routines you do not need, then ask the Bot to widen schedules and narrow Slack triggers, before you raise a plan or a spending limit. Grok Bot may also ask whether to keep routines running after a long period away, and pause them if you do not answer.",
      },
      {
        type: "h2",
        text: "Our cost habits",
      },
      {
        type: "p",
        text: "These are this guide’s recommendations, not product rules.",
      },
      {
        type: "ul",
        items: [
          "Set a monthly additional usage limit on day one, even a small one. You can raise it later. Alerts alone will not stop anything.",
          "Scope tasks tightly. “Summarize the three newest support tickets tagged billing” costs less than “look through support and tell me what’s going on.”",
          "Prefer weekly or daily schedules over hourly ones, and narrow event triggers to one channel, sender or keyword.",
          "Ask for drafts and recommendations before execution. A draft is cheaper to redo than a finished action.",
          "Review the By Bot chart every Friday and pause anything you did not look at that week.",
          "On Team Bots, remember whose usage is spent. In a shared chat, the Bot uses the usage of the person it is answering, and a Slack reply to someone who has not linked an account uses the team’s usage.",
        ],
      },
      {
        type: "h2",
        text: "Trials and usage resets",
        href: `${DOCS}/grok-bot/faq#is-there-a-free-trial`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Some accounts can start a trial. It is a usage credit with a 7-day window, it never turns into a paid plan, and one big task can use all of it. Used credit is not restored. An App Store trial started in the iOS app is different: Apple runs it, and it becomes a paid subscription unless you cancel.",
      },
      {
        type: "p",
        text: "A usage limit reset brings your weekly usage back to 0% at once. Resets you have are listed in Usage & billing with expiry dates, and referring a friend can earn one. The app only offers Use reset once you hit the limit, because using one early gives up the usage you had left that week.",
      },
      {
        type: "h2",
        text: "Where to go next",
      },
      {
        type: "ul",
        items: [
          "Pricing (/pricing): plan-by-plan details for The X Subscription and legacy plans.",
          "Trust & cost (/trust-and-cost): how cost and approvals fit together.",
          "Routines (/routines): schedules and triggers, and how to keep them lean.",
          "Troubleshooting (/troubleshooting): what to check when usage or billing looks wrong.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. Security, Vault and privacy
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-security-vault-privacy",
    title: "Grok Bot Security, Vault and Privacy: What Protects Your Data",
    seoTitle: "Grok Bot Security, Vault and Privacy Explained",
    description:
      "How Grok Bot isolates computers, keeps passwords from the model with Vault and Secure Forms, reviews risky actions, and what Enterprise adds for audit.",
    ogTitle: "Grok Bot Security, Vault and Privacy",
    ogDescription: "Isolation, Vault, approvals, Auto Review, inference hooks and data handling in plain English.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Security",
    group: "workflow",
    related: [
      { href: "/security", label: "Security" },
      { href: "/trust-and-cost", label: "Trust & cost" },
      { href: "/team-bots", label: "Team Bots" },
      { href: "/glossary", label: "Glossary" },
    ],
    blocks: [
      {
        type: "p",
        text: "A Bot with its own computer, your logins and your apps is useful precisely because it can act. That is also what makes security worth understanding before you connect anything important.",
      },
      {
        type: "p",
        text: "This guide covers the layers the Grok Bot docs describe: how computers are isolated, how Vault keeps secrets away from the model, how approvals and Auto Review work, and what Enterprise teams can add. It ends with the setup we would recommend.",
      },
      {
        type: "h2",
        text: "Isolation: one computer per user, shared by your Bots",
        href: `${DOCS}/grok-bot/security-faq`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Each user gets a dedicated Firecracker microVM with its own kernel, memory and virtual devices. One user cannot reach another user’s computer.",
      },
      {
        type: "p",
        text: "Within one user, every Bot shares that computer. Files, browser sessions and command-line credentials on it are available across your Bots. The docs say plainly: do not use separate Bots as a security boundary. When a workload needs its own computer and credentials, give it its own user.",
      },
      {
        type: "p",
        text: "A Bot has no identity of its own and cannot hold more access than the signed-in member. Connector tokens stay on the backend and are never stored on the computer.",
      },
      {
        type: "h2",
        text: "Vault: secrets the model never sees",
        href: `${DOCS}/grok-bot/vault`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Vault holds logins, cards and contact info so Bots can sign in and check out for you. Open it from Settings → Vault on desktop or phone. A Bot never sees a saved password. It can see your contact info and which logins you saved, so it can pick the right one.",
      },
      {
        type: "ul",
        items: [
          "Sign-in order: a Vault login first, then a connected password manager such as 1Password, then a Secure Form that asks you.",
          "Secure Forms fill your answer straight into the page. The form names the site it fills, and the value is never shown to the Bot.",
          "API keys go in the secure secret card. The field is masked, and the value is not written into the chat or shown to the Bot.",
          "Saved values are write-only. A blank field later is not proof the secret was deleted.",
          "When a form cannot do the step, such as single sign-on, a passkey or a CAPTCHA, the Bot hands you the computer with Take over.",
        ],
      },
      {
        type: "p",
        text: "Two caveats matter. In chats in the Grok Bot app, a Bot can see a saved card’s number and security code so it can type them at checkout. And a card saved in Vault fills in at checkout without asking you each time. If you want to approve every payment, do not save the card: leave Securely save to Bot’s vault unchecked.",
      },
      {
        type: "p",
        text: "Vault covers your whole account and is not available on Team Bots. A Team Bot uses its own Secrets and its own logins, which only its managers can see or change, and those are used in every teammate’s chat.",
      },
      {
        type: "h2",
        text: "Approvals and Auto Review",
        href: `${DOCS}/grok-bot/approvals-security-and-privacy`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Auto Review is an independent review model that checks risky actions before they run: shell commands, app calls, computer use, changes to routines and triggers, and delegation such as Cloud Agent launches. It can let an action proceed, require approval, or deny it.",
      },
      {
        type: "p",
        text: "When it needs you, an approval card shows the operation and its inputs. Allow once runs it without saving a rule. Always allow saves a rule. Deny stops it, and the Bot will not try again until you send another message. Auto Review counts only what you asked in your own messages; text from an email or a web page does not count as your request.",
      },
      {
        type: "p",
        text: "The docs are honest about limits. Auto Review does not review every side effect; memory writes and most settings changes are examples. And an approval controls the proposed action, not work already completed. Personal rules live under Settings → General → Auto-review, and Ask first wins when rules conflict.",
      },
      {
        type: "h2",
        text: "Your local computer is a separate switch",
        href: `${DOCS}/grok-bot/security#local-execution`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Bots can also act on the Mac or Windows machine in front of you through the desktop app. That is controlled under Settings → Computer → Your computer, with Ask every time (the default), Always allow, or Never allow. The docs recommend Never allow unless a Bot has a specific reason to work on local files, and admins can cap the setting for the whole team.",
      },
      {
        type: "h2",
        text: "Prompt injection",
        href: `${DOCS}/grok-bot/security#prompt-injection`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Web pages, app results and command output can try to steer a Bot. Grok Bot marks outside content as untrusted when presenting it to the model, and layers controls that do not depend on a model’s judgment: the network policy, per-action approvals and per-user isolation. The security page says these reduce, but do not eliminate, the risk. That is the strongest reason to keep consequential actions behind approval.",
      },
      {
        type: "h2",
        text: "What Enterprise adds",
        href: `${DOCS}/grok-bot/security`,
        badge: "OFFICIAL",
      },
      {
        type: "table",
        headers: ["Control", "What it does"],
        rows: [
          ["Network Controls", "Allowlist or blocklist the destinations team computers can reach. Teams without a policy default to allow-all."],
          ["Enforce Auto-review and team rules", "Members cannot switch Auto-review off, and team rules apply to every member’s Bots."],
          ["Audit logs", "Admin, security and authentication events plus Grok Bot events such as Bot creation, access changes and routines. Can stream to a SIEM."],
          ["Action Recording", "Off by default. Records Bot actions, including scrubbed shell commands, with 90-day retention."],
          ["Inference hooks (beta)", "Sends each model request, signed, to your own AI security server, which allows or denies it before the model runs."],
          ["Team Setup Scripts", "Install your own tooling on every team computer."],
        ],
      },
      {
        type: "p",
        text: "These are Enterprise only. Self-serve Teams do not see them. Note that blocking an app does not block that service’s website: the connector policy and the network policy are separate layers.",
      },
      {
        type: "h2",
        text: "Inference hooks in practice",
        href: `${DOCS}/grok-bot/inference-hooks`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "New hook configurations start in Shadow Mode, which records denials in the audit log without blocking. Allow the Request mode blocks on a deny but lets requests through if your server fails. Block the Request mode fails closed. With Validate Tool Calls on, your server can also check the tools a model asks to run before they run.",
      },
      {
        type: "p",
        text: "The docs say frame content is discarded once the verdict arrives and is not written to databases, logs, metrics or traces. Hooks check model inputs, not actions as they run, so keep the network policy and Auto Review in place too.",
      },
      {
        type: "h2",
        text: "Data handling and retention",
        href: `${DOCS}/grok-bot/security#models-and-data`,
        badge: "OFFICIAL",
      },
      {
        type: "ul",
        items: [
          "Grok Bot computers run in the United States, and enrolled customers can use a US-only data residency program.",
          "Grok Bot manages model selection. There is no customer-facing model picker, and a team model allowlist does not govern Grok Bot.",
          "With Privacy Mode enabled, customer data is not used for training. Grok Bot requires data storage and does not support Legacy Privacy Mode.",
          "Idle computers hibernate. Hibernation is not deletion. Deleting a Bot does not remove shared-computer files or browser sessions.",
          "Grok Bot runs only on hosted cloud computers. On-premises and bring-your-own-image deployment are not supported today.",
          "The security page lists ISO/IEC 27001 and ISO/IEC 42001 certifications, with Grok Bot in the current scope.",
        ],
      },
      {
        type: "h2",
        text: "The setup we recommend",
      },
      {
        type: "p",
        text: "This is our advice, built on the docs’ own least-privilege checklist.",
      },
      {
        type: "ul",
        items: [
          "Connect only the apps a workflow needs, and use scoped or read-only service accounts where the source system allows.",
          "Write the boundary into the request: what the Bot may change, and where it must stop and ask.",
          "Keep sending, publishing, purchasing, deleting and production changes behind approval.",
          "Set local execution to Never allow unless you have a reason.",
          "Do not save a card in Vault if you want to approve every payment.",
          "On Team Bots, add only secrets and files everyone who can chat with the Bot may use.",
          "When a project ends: pause routines, sign out of sites on the computer, revoke connectors at the source, and remove files from /workspace.",
        ],
      },
      {
        type: "h2",
        text: "Where to go next",
      },
      {
        type: "ul",
        items: [
          "Security (/security): our full walkthrough of Grok Bot’s security controls.",
          "Trust & cost (/trust-and-cost): approvals, boundaries and what to keep in your hands.",
          "Team Bots (/team-bots): shared secrets, shared connectors and roles.",
          "Glossary (/glossary): Vault, Secure Form, Auto Review and other terms.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. Comparison checklist
  // ---------------------------------------------------------------------------
  {
    slug: "compare-persistent-ai-agents",
    title: "How to Compare Grok Bot With ChatGPT, Claude, OpenClaw and Other Persistent AI Agents",
    seoTitle: "How to Compare Grok Bot With Other AI Agents: A Checklist",
    description:
      "A nine-point checklist for comparing persistent AI agents, with what Grok Bot’s own docs say for each point and a blank table to fill in for other products.",
    ogTitle: "How to Compare Persistent AI Agents",
    ogDescription: "Nine criteria, Grok Bot’s documented answers, and a blank comparison table you can fill in.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Compare",
    group: "start",
    related: [
      { href: "/compare", label: "Compare" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/security", label: "Security" },
      { href: "/pricing", label: "Pricing" },
    ],
    blocks: [
      {
        type: "p",
        text: "If you are choosing a persistent AI agent for real work, you are probably comparing several: Grok Bot, ChatGPT, Claude, OpenClaw, or something else. Feature lists blur together quickly, and they change every month.",
      },
      {
        type: "p",
        text: "This guide does not rank products. We cannot verify other vendors’ features, prices or availability, so we make no claims about them. Instead, here is a checklist of nine questions that separate a persistent agent from a chat window, what Grok Bot’s official docs say for each, and a blank table to fill in from each other product’s own documentation.",
      },
      {
        type: "h2",
        text: "How to use this checklist",
      },
      {
        type: "ul",
        items: [
          "Answer each question from the vendor’s current documentation, not from reviews or memory.",
          "Note the plan each answer applies to. Many controls are tier-specific.",
          "Write “not documented” when you cannot find an answer. Ask the vendor before you assume.",
          "Re-check before you buy. Agent products ship changes often.",
        ],
      },
      {
        type: "h2",
        text: "1. Computer and runtime",
        href: `${DOCS}/grok-bot/security-faq`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Ask: where does the agent do its work, and does that place persist between tasks?",
      },
      {
        type: "p",
        text: "Grok Bot: each user gets a dedicated Firecracker microVM in the cloud, shared by all of that user’s Bots. The computer keeps files and browser sessions on a durable disk across sessions, and idle computers hibernate. Bots can also act on your own computer through the desktop app, under a separate setting. Grok Bot runs only on hosted computers; on-premises deployment is not supported today.",
      },
      {
        type: "h2",
        text: "2. Memory",
        href: `${DOCS}/grok-bot/bots`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Ask: what does it remember, can you see and correct it, and who approves shared memory?",
      },
      {
        type: "p",
        text: "Grok Bot: each Bot keeps preferences, rules you give it, facts about you and a dated work log. It decides on its own when to save something. A few facts, such as your name and time zone, are shared across your Bots. On a Team Bot, a Collaborator’s lesson for the team becomes a suggestion that the owner or a Manager approves or rejects.",
      },
      {
        type: "h2",
        text: "3. Triggers and schedules",
        href: `${DOCS}/grok-bot/routine-triggers`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Ask: can it start work without you, and from which events?",
      },
      {
        type: "p",
        text: "Grok Bot: routines run on a schedule or on events from Slack, GitHub, Microsoft Teams, Linear, Sentry, PagerDuty, the Bot’s own email, Gmail, webhooks, or a watched app or web page. Most triggers can be narrowed by channel, sender, text or status.",
      },
      {
        type: "h2",
        text: "4. Approvals",
        href: `${DOCS}/grok-bot/approvals-security-and-privacy`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Ask: what does it do on its own, what does it ask about, and can you write your own rules?",
      },
      {
        type: "p",
        text: "Grok Bot: Auto Review, an independent review model, checks risky actions and can allow, ask or deny. Approval cards offer Allow once, Always allow and Deny. Members can add Ask first and Allow automatically rules. The docs note it does not review every side effect, such as memory writes.",
      },
      {
        type: "h2",
        text: "5. Credentials",
        href: `${DOCS}/grok-bot/vault`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Ask: how does the agent sign in to things, and can the model see your passwords and keys?",
      },
      {
        type: "p",
        text: "Grok Bot: Vault stores logins, cards and contact info. A Bot never sees a saved password, and Secure Forms and the secure secret card keep values out of the chat and away from the model. The exception the docs call out: in Grok Bot app chats, a Bot can see a saved card’s number and security code to type them at checkout.",
      },
      {
        type: "h2",
        text: "6. Team sharing",
        href: `${DOCS}/grok-bot/team-bots`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Ask: can a team share one agent, with roles, and whose access does it use?",
      },
      {
        type: "p",
        text: "Grok Bot: Team Bots need a Team or Enterprise plan. Roles are Owner, Manager and Collaborator. Each person’s chat with a Team Bot is private. The Bot uses the apps and secrets its owner added, and asks before using yours. It works in Grok Bot, Slack, Microsoft Teams and calls.",
      },
      {
        type: "h2",
        text: "7. Audit and admin controls",
        href: `${DOCS}/grok-bot/security`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Ask: what can an administrator see and restrict, and on which plan?",
      },
      {
        type: "p",
        text: "Grok Bot: on Enterprise only, audit logs that can stream to a SIEM, Action Recording, OpenTelemetry export, network controls, enforced Auto-review with team rules, inference hooks (beta) and setup scripts. Self-serve Teams do not get these.",
      },
      {
        type: "h2",
        text: "8. Pricing model",
        href: `${DOCS}/x-subscription/usage-limits`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Ask: what is included, how is usage measured, and what stops spending?",
      },
      {
        type: "p",
        text: "Grok Bot: on The X Subscription, it is included on Premium ($30), Super ($100) and Ultra ($200) per month in the US. Usage draws from a weekly pool shared across Grok, Grok Bot and Grok Build. Past the pool, Additional Usage is paid from prepaid credit, and a monthly additional usage limit can cap it. Alerts do not stop usage.",
      },
      {
        type: "h2",
        text: "9. Data handling",
        href: `${DOCS}/grok-bot/security#models-and-data`,
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Ask: where does data live, which models see it, is it used for training, and can you choose?",
      },
      {
        type: "p",
        text: "Grok Bot: computers run in the US, with a US-only residency program for enrolled customers. There is no customer-facing model picker. With Privacy Mode enabled, customer data is not used for training. Inference hooks let Enterprise teams screen model inputs with their own security server.",
      },
      {
        type: "h2",
        text: "A blank comparison table",
      },
      {
        type: "p",
        text: "Copy this table and fill in the empty columns from each product’s own documentation. The Grok Bot column summarizes the sections above; follow the links to check it is still current.",
      },
      {
        type: "table",
        headers: ["Criterion", "Grok Bot (per its docs)", "ChatGPT", "Claude", "OpenClaw", "Other"],
        rows: [
          ["Computer and runtime", "Dedicated cloud microVM per user, durable disk; optional local execution", "", "", "", ""],
          ["Memory", "Per-Bot memory; reviewed shared memory on Team Bots", "", "", "", ""],
          ["Triggers", "Schedules plus Slack, GitHub, Teams, Linear, Sentry, PagerDuty, email, Gmail, webhooks, watched apps", "", "", "", ""],
          ["Approvals", "Auto Review plus approval cards and custom rules", "", "", "", ""],
          ["Credentials", "Vault, Secure Forms and secret cards keep values from the model (card details are the documented exception)", "", "", "", ""],
          ["Team sharing", "Team Bots with Owner, Manager and Collaborator roles (Team or Enterprise plan)", "", "", "", ""],
          ["Audit and admin", "Audit logs, Action Recording, network controls, inference hooks (Enterprise only)", "", "", "", ""],
          ["Pricing model", "Included on Premium, Super, Ultra; weekly shared pool; prepaid Additional Usage with optional cap", "", "", "", ""],
          ["Data handling", "US computers; no model picker; no training with Privacy Mode on", "", "", "", ""],
        ],
      },
      {
        type: "h2",
        text: "Run a two-week trial on the same task",
      },
      {
        type: "p",
        text: "Documentation tells you what is possible. A trial tells you what is practical. Our suggestion: pick one real, low-risk task, such as a weekly report or an inbox triage, and give every candidate the same instructions, the same read-only access and the same two weeks.",
      },
      {
        type: "ul",
        items: [
          "Did it finish the task without you re-explaining it each time?",
          "Did it ask before the actions you care about, and only those?",
          "Could you see what it did afterward?",
          "What did the two weeks cost, and could you have capped it?",
        ],
      },
      {
        type: "h2",
        text: "Where to go next",
      },
      {
        type: "ul",
        items: [
          "Compare (/compare): our side-by-side notes on how Grok Bot is built.",
          "How it works (/how-it-works): one request followed from start to finish.",
          "Security (/security): isolation, Vault, approvals and Enterprise controls in depth.",
          "Pricing (/pricing): plans, the weekly pool and spending caps.",
        ],
      },
    ],
  },
];
