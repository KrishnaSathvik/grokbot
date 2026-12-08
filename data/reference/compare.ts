import type { ReferenceDoc } from "@/lib/content/types";

export const COMPARE_DOC: ReferenceDoc = {
  href: "/compare",
  eyebrow: "Compare",
  title: "Grok Bot vs Grok, Grok Build and the Grok API",
  seoTitle: "Grok Bot vs Grok vs Grok Build vs Grok API: Which to Use",
  description:
    "What Grok, Grok Automations, Grok Bot, Grok Build and the Grok API are each for, how they share one subscription and usage pool, and when to pick which.",
  ogTitle: "Grok Bot, Grok, Grok Build or the API?",
  ogDescription:
    "A plain comparison of SpaceXSI’s Grok products, the shared usage pool, and a checklist for comparing persistent agents.",
  intro:
    "SpaceXSI now sells several products under the Grok name. They overlap at the edges: Grok can run Automations, Grok Bot can hand coding to Grok Build’s cloud agents, and all three apps draw from one weekly usage pool on The X Subscription. This page sorts out what each one is for and when to use which.",
  checkedAt: "2026-12-08",
  sections: [
    {
      id: "the-lineup",
      title: "The lineup in one line each",
      blocks: [
        {
          type: "p",
          text: "When Cursor was renamed Grok Build on November 30, 2026, SpaceXSI described its product family like this:",
        },
        {
          type: "table",
          headers: ["Product", "Official one-line description"],
          rows: [
            ["Grok", "General chat assistant"],
            ["Grok Build (formerly Cursor)", "Coding app, built for developers and enterprise teams"],
            ["Grok Bot", "AI teammates for general knowledge work"],
            ["Grok API", "Products for voice, image, and more"],
            ["Grok Origin", "Agent-first code repository"],
          ],
        },
        {
          type: "p",
          text: "The Grok Bot FAQ is explicit that Grok (the chat app) and Grok Bot are two different apps. A paywall or a Weekly SuperGrok Limit in the Grok app is not about Grok Bot.",
        },
      ],
    },
    {
      id: "what-each-is-for",
      title: "What each product is for",
      blocks: [
        {
          type: "h3",
          text: "Grok: chat, plus Automations",
        },
        {
          type: "p",
          text: "Grok supports chat, voice, and image and video generation. Its Automations feature runs jobs on its own: you describe the work once, choose when it runs, and every run is a fresh request with the same instructions and current data.",
        },
        {
          type: "p",
          text: "Automations run on a schedule (once, daily, weekdays, weekly, monthly or yearly) or when an incoming email matches your filters. Each run opens a real conversation saved to the run history, and reports back by email, app notification, both or neither. The launch post said scheduled automations are available to everyone and email triggers are included with SuperGrok.",
        },
        { type: "h3", text: "Grok Bot: persistent teammates with a computer" },
        {
          type: "p",
          text: "The FAQ describes the difference from an AI assistant: Bots can use a persistent cloud computer, connected tools, websites and files to complete work, not only answer questions. They can continue in the background, keep role-specific context, and coordinate with other Bots.",
        },
        {
          type: "p",
          text: "Bots run routines on schedules and on events from apps such as Slack, GitHub, Gmail and webhooks, ask before sensitive actions, build Pages, and can be shared as Team Bots in Slack and Microsoft Teams. Grok Bot runs as a desktop app on macOS, Windows and Linux, with companion apps on iOS and Android.",
        },
        { type: "h3", text: "Grok Build: coding agents" },
        {
          type: "p",
          text: "Grok Build is the coding app that was Cursor: the IDE, the Agents Window for running many agents in parallel, cloud agents, multiplayer Projects, hosted Apps, an Agents SDK, and computer use locally or in the cloud. The Grok Build TUI is its companion terminal product.",
        },
        { type: "h3", text: "Grok API: building your own products" },
        {
          type: "p",
          text: "The Grok API is for developers building their own applications. Official announcements cover APIs for voice agents, speech to text and text to speech, image generation, and Collections for retrieval. API products have their own per-use pricing; for example, the Voice Agent API launched at a flat $0.05 per minute of audio.",
        },
      ],
    },
    {
      id: "comparison-table",
      title: "Side-by-side comparison",
      blocks: [
        {
          type: "table",
          headers: ["", "Grok (chat + Automations)", "Grok Bot", "Grok Build", "Grok API"],
          rows: [
            ["Built for", "Asking, researching and creating in a chat", "Delegating ongoing knowledge work to AI teammates", "Writing and shipping code with agents", "Building your own apps on Grok models"],
            ["Who uses it", "Anyone", "Individuals and teams", "Developers and engineering teams", "Developers"],
            ["Where it runs", "grok.com and the Grok apps", "A cloud computer per user; desktop and phone apps", "Desktop app, terminal (TUI), web, cloud agents", "Your own software"],
            ["Runs on its own", "Automations on a schedule or email trigger", "Routines on schedules and app events; can offer to take on work", "Cloud agents and workflows you start", "Whatever your code does"],
            ["Works in your apps", "Connectors you add to an automation or chat", "Plugins and connectors, a browser, files, Slack and Microsoft Teams", "Your repositories and tools via MCP", "Tools you integrate yourself"],
            ["Asks before acting", "Not described in the Automations post", "Approval cards for sensitive actions", "Not described in the rename post", "You design it"],
            ["Shared with a team", "Not described", "Team Bots with roles and private chats", "Multiplayer Projects", "Your own app’s users"],
            ["How it is paid for", "X Subscription weekly pool", "X Subscription weekly pool (Premium and above)", "X Subscription weekly pool; third-party models from prepaid credit", "Per-use API pricing"],
          ],
        },
        {
          type: "p",
          text: "The table summarizes the official pages listed under Sources. Where a cell says “not described”, the source this guide checked doesn’t cover it; that doesn’t mean the feature is missing.",
        },
      ],
    },
    {
      id: "when-to-use-which",
      title: "When to use which (this guide’s advice)",
      blocks: [
        {
          type: "table",
          headers: ["If you want to…", "Start with"],
          rows: [
            ["Ask a question, draft something, or generate an image", "Grok"],
            ["Get a morning summary or an alert when a certain email arrives", "Grok Automations"],
            ["Hand off a job that spans several apps and websites, needs logins, and continues over days", "Grok Bot"],
            ["Give a whole team one shared assistant in Slack or Microsoft Teams", "A Grok Bot Team Bot"],
            ["Write, refactor, review or test code", "Grok Build"],
            ["Have a non-coding teammate trigger well-defined code fixes", "Grok Bot, delegating to Grok Build cloud agents"],
            ["Add Grok voice, image or search features to your own product", "Grok API"],
          ],
        },
        {
          type: "p",
          text: "A rough rule: if the work ends when you read the answer, use Grok. If it needs a computer, your accounts and follow-through, use Grok Bot. If the output is code in a repository, use Grok Build. If the output is your own product, use the API.",
        },
      ],
    },
    {
      id: "how-they-connect",
      title: "How the products connect",
      blocks: [
        {
          type: "ul",
          items: [
            "Grok Bot can hand coding work to Grok Build cloud agents. When a cloud agent finishes, the Bot attaches the images, videos and files cited in its final report. Team admins can turn this delegation off; it is on by default.",
            "SpaceXSI’s pre-built EPD Teammate Team Bot files bugs in Linear and runs cloud coding agents that return verified PRs.",
            "Grok Bot signs in with the account used for Grok Build. The docs still call it a Cursor account.",
            "If you tag @Cursor in Slack, GitHub, Linear, Jira or other apps, switch to @Build from December 7, 2026.",
          ],
        },
      ],
    },
    {
      id: "one-subscription",
      title: "One subscription, one usage pool",
      blocks: [
        {
          type: "p",
          text: "The X Subscription launched on October 12, 2026 and brings Grok, Grok Bot, Grok Build and X Premium into one plan. Each paid seat gets a weekly pool for eligible first-party usage, shared across Grok, Grok Bot and Grok Build rather than split into product quotas.",
        },
        {
          type: "table",
          headers: ["Plan (US, monthly)", "Price", "Grok Bot included?"],
          rows: [
            ["Free", "$0", "No"],
            ["Plus", "$8", "No"],
            ["Premium", "$30", "Yes"],
            ["Super", "$100", "Yes, with a larger weekly pool than Premium"],
            ["Ultra", "$200", "Yes, with a larger weekly pool than Premium"],
          ],
        },
        {
          type: "ul",
          items: [
            "Usage rates vary by product, so different activities draw different amounts from the pool.",
            "Past the weekly pool, usage becomes Additional Usage, paid from prepaid top-up credit.",
            "Third-party models in Grok Build are not in the pool. They are billed at API list prices from prepaid credit from the first use.",
            "A monthly additional-usage limit (spending cap) can cap paid Additional Usage. Alerts tell you about spending but don’t stop it.",
            "On self-serve team plans each seat has its own weekly pool; seats don’t share pools, but the team shares a prepaid balance.",
            "Older plans such as SuperGrok and Cursor (now Grok Build) plans continue unless you switch.",
          ],
        },
        {
          type: "p",
          text: "The X Subscription pages describe the pool for the Grok apps, Grok Bot and Grok Build. They do not list Grok API products among the surfaces it covers.",
        },
      ],
    },
    {
      id: "comparing-persistent-agents",
      title: "Comparing with other persistent agents",
      blocks: [
        {
          type: "p",
          text: "Several companies now sell agents that keep context and act over time. This guide makes no claims about other products, because we can’t verify their features or prices. Instead, check each product against these criteria using its own official documentation, and write down where you found each answer.",
        },
        { type: "h3", text: "Where and how it works" },
        {
          type: "ul",
          items: [
            "Does the agent have its own computer, and does it persist between sessions?",
            "Does it work in a real browser with your logins, or only through APIs?",
            "Which of your apps does it connect to, and can you add your own (for example, through MCP)?",
            "Can it run on a schedule or start from events in your apps?",
          ],
        },
        { type: "h3", text: "Control and safety" },
        {
          type: "ul",
          items: [
            "Which actions require your approval, and can you set rules per tool?",
            "How are secrets and passwords handled? Can you avoid pasting them into chat?",
            "What does it log, and can you review what it did and why?",
            "Can admins limit connectors, sharing and network access for a team?",
          ],
        },
        { type: "h3", text: "Memory and teams" },
        {
          type: "ul",
          items: [
            "What does it remember, and can you see, edit and delete those memories?",
            "Can a team share one agent while keeping each person’s chats private?",
            "Who reviews what a shared agent learns before it applies to everyone?",
          ],
        },
        { type: "h3", text: "Cost and commitment" },
        {
          type: "ul",
          items: [
            "Is usage pooled with other products you already pay for?",
            "What happens when you hit a limit: does work stop, or does paid usage start?",
            "Can you cap spending, and do alerts stop usage or only warn?",
            "Can you export or move your setup if you leave?",
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Cursor is now Grok Build (news)", href: "https://grok.com/news/cursor-is-now-grok-build" },
    { label: "Automations in Grok (news)", href: "https://grok.com/news/grok-automations" },
    { label: "Introducing The X Subscription (news)", href: "https://grok.com/news/x-subscription" },
    { label: "Grok Voice Agent API (news)", href: "https://grok.com/news/grok-voice-agent-api" },
    { label: "Grok STT and TTS APIs (news)", href: "https://grok.com/news/grok-stt-and-tts-apis" },
    { label: "Grok Imagine API (news)", href: "https://grok.com/news/grok-imagine-api" },
    { label: "Grok Collections API (news)", href: "https://grok.com/news/grok-collections-api" },
    { label: "Grok Bot FAQ (docs)", href: "https://docs.grok.com/grok-bot/faq" },
    { label: "Grok Bot overview (docs)", href: "https://docs.grok.com/grok-bot/overview" },
    { label: "Files and results: results from Cloud Agents (docs)", href: "https://docs.grok.com/grok-bot/files-and-results" },
    { label: "Grok Bot for teams and enterprises (docs)", href: "https://docs.grok.com/grok-bot/teams-and-enterprises" },
    { label: "Team Bots (news)", href: "https://grok.com/news/team-bots" },
    { label: "X Subscription pricing (docs)", href: "https://docs.grok.com/x-subscription/pricing" },
    { label: "Usage limits (docs)", href: "https://docs.grok.com/x-subscription/usage-limits" },
    { label: "Spending caps (docs)", href: "https://docs.grok.com/x-subscription/spending-caps" },
    { label: "Grok Bot on The X Subscription (docs)", href: "https://docs.grok.com/x-subscription/grok-bot" },
    { label: "Introducing Grok Bot 1.0 (news)", href: "https://grok.com/news/grok-bot-1-0" },
    { label: "Grok Build: MCP in the Agents Window (docs)", href: "https://docs.grok.com/build/agents-window/mcp" },
    { label: "Do I have to switch? (docs)", href: "https://docs.grok.com/x-subscription/do-i-have-to-switch" },
    { label: "Grok Bot release notes", href: "https://grok.com/product/bot/changelog" },
  ],
  related: [
    { label: "Pricing", href: "/pricing" },
    { label: "How it works", href: "/how-it-works" },
    { label: "Trust and cost", href: "/trust-and-cost" },
    { label: "Developers", href: "/developers" },
  ],
};
