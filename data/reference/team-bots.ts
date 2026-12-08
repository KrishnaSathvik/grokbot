import type { ReferenceDoc } from "@/lib/content/types";

const DOCS = "https://docs.grok.com/grok-bot";

export const TEAM_BOTS_DOC: ReferenceDoc = {
  href: "/team-bots",
  eyebrow: "Team Bots",
  title: "Team Bots: one shared Bot for the whole team",
  seoTitle: "Grok Team Bots: Sharing, Roles, Privacy and Setup",
  description:
    "How Grok Bot Team Bots work: shared context, private chats, owner and Manager roles, Slack and Microsoft Teams, plans, setup steps and best practices.",
  ogTitle: "Team Bots, explained",
  ogDescription:
    "Shared context, private chats, roles, Slack and Teams presence, and how to build a Team Bot well.",
  intro:
    "A Team Bot is a Grok Bot shared with your team. Everyone works with the same Bot and the same apps, skills and files, but each person’s chat stays private. This page covers how sharing, roles, memory, apps and usage work, which plans include Team Bots, and how to build one that people actually use.",
  checkedAt: "2026-12-08",
  sections: [
    {
      id: "what-a-team-bot-is",
      title: "What a Team Bot is",
      blocks: [
        {
          type: "p",
          text: "SpaceXSI launched Team Bots on September 28, 2026, describing them as Grok Bots that work and learn alongside your team. The docs compare one to an internal tool: you build a Bot that handles a real workflow, then make it available to a teammate or the whole team.",
        },
        {
          type: "p",
          text: "Where a personal Bot takes on a task you repeat, a Team Bot takes it on for everyone. The docs give examples such as a Launch Bot that keeps a campaign on schedule, a Copy Bot that writes in your brand voice, or a Research Bot that answers questions from customer interviews.",
        },
        {
          type: "p",
          text: "The launch post says every Team Bot brings together four things:",
        },
        {
          type: "table",
          headers: ["Ingredient", "What it gives the Bot"],
          rows: [
            ["Context", "Relevant files, instructions and skills, from brand guides to internal documentation."],
            ["Plugins", "The ability to work in apps such as Salesforce, Notion and GitHub. Each person can connect them, or they can be configured for the whole team."],
            ["Credentials", "Secure access to third-party APIs that have no plugin."],
            ["Memories", "A way to keep what it learns and get better at its role over time."],
          ],
        },
        {
          type: "p",
          text: "Team Bots run in the cloud. The docs note that a Bot running on your own computer stays personal.",
        },
      ],
    },
    {
      id: "privacy-and-memory",
      title: "Private chats, shared learning",
      blocks: [
        {
          type: "p",
          text: "Everyone works with the same Bot, with one set of apps, secrets, skills and files. Each person’s chat with it is private: the owner and Managers can’t read yours, and you can’t read theirs.",
        },
        {
          type: "p",
          text: "Learning works on two levels. Team memory and skills apply to everyone, so when one person teaches the Bot something for the team, the whole team benefits. What the Bot learns about you stays in your own chats.",
        },
        {
          type: "p",
          text: "Because one person’s lesson changes the Bot for everyone, team learning has a reviewer. When a Collaborator teaches the Bot something for the team, it saves a suggestion. The owner or a Manager approves or rejects it under Review learnings. Changes the owner or a Manager makes themselves apply right away.",
        },
        {
          type: "p",
          text: "SpaceXSI’s Data Bot post describes this in practice: the Bot might learn which teammate owns a pipeline, or that an earlier metric drop was a regional holiday, and the data team reviews those proposed memories before they are shared with everyone.",
        },
      ],
    },
    {
      id: "sharing-and-roles",
      title: "Sharing, ownership and permissions",
      blocks: [
        {
          type: "p",
          text: "Anyone on your team can create and share a Team Bot, unless a team admin limits sharing to admins. A Bot can have any number of Managers.",
        },
        {
          type: "table",
          headers: ["Role", "What they can do"],
          rows: [
            ["Owner", "Everything a Manager can, plus delete the Bot. The owner is whoever created it."],
            ["Manager", "Change the Bot’s settings, review what it learns, and share it."],
            ["Collaborator", "Chat with the Bot and teach it."],
          ],
        },
        { type: "h3", text: "Whose apps and computer it uses" },
        {
          type: "p",
          text: "A Team Bot uses the apps and secrets its owner added. In your own chat it can also use your apps, but asks first with an Allow card. In a shared chat (Slack channels, threads, group DMs, and group chats in Grok Bot) it uses its owner’s apps and asks before it uses yours.",
        },
        {
          type: "table",
          headers: ["", "Your own chat, or a Slack DM", "A shared chat"],
          rows: [
            ["Computer", "Your Grok Bot computer", "One shared computer of the Bot’s own"],
            ["Usage", "Yours", "The person it’s answering"],
            ["Who answers approval cards", "You", "Only the person it’s answering"],
          ],
        },
        {
          type: "p",
          text: "In a shared chat the Bot never works on your computer, so nothing on it shows up in a channel. A Slack reply to someone who hasn’t linked an account, or isn’t on your team, uses your team’s usage.",
        },
        { type: "h3", text: "Shared connectors" },
        {
          type: "p",
          text: "Your account only ever acts for you, with one exception: a shared connector. Once a team admin turns on Allow Shared Logins (off by default), a Manager can let everyone use an app through one account. Anyone who talks to the Bot can then act as that account, changes included. The docs say to share only an account that holds nothing sensitive. Some apps also let the Bot sign in with an account of its own.",
        },
        { type: "h3", text: "Admin controls" },
        {
          type: "ul",
          items: [
            "Bot sharing: Everyone (default) or Admins only. Bots already shared stay shared.",
            "Allow Shared Logins: off by default.",
            "Slack Workspace Access: lets Slack workspace members who aren’t on the team use Team Bots without a linked account; their replies use the team’s usage. On by default. Slack guests and Slack Connect channels are never included.",
            "Manage Bots: lists every Bot on the team, shows and changes access, and can auto-add a Bot to groups’ sidebars. Admins can delete any Bot here.",
          ],
        },
      ],
    },
    {
      id: "where-team-bots-work",
      title: "Where Team Bots work: Grok Bot, Slack, Microsoft Teams and calls",
      blocks: [
        {
          type: "p",
          text: "Each teammate has a private chat with a Team Bot in Grok Bot, on desktop or phone. You can voice chat with a Team Bot on desktop and add it to group chats with other cloud Bots.",
        },
        {
          type: "table",
          headers: ["Place", "How people use it", "Setup notes"],
          rows: [
            ["Slack", "Mention it in a channel or thread, or send it a DM. Each Team Bot has its own handle.", "Share the Bot first, then the owner or a Manager chooses Connect under Bring to your team’s Slack. A Slack workspace admin may need to approve the app. Each teammate links their Slack account once per workspace."],
            ["Microsoft Teams", "Mention it in a channel, add it to a group chat, or message it.", "A team admin turns on Microsoft Teams, the owner or a Manager connects the Bot, and a Microsoft Teams admin approves it."],
            ["Calls", "It can join Google Meet, Zoom and Microsoft Teams calls.", "Only when your team allows meetings. The docs list Meetings on Team, Enterprise, Ultra and Super plans."],
          ],
        },
        {
          type: "p",
          text: "Who can talk to it in Slack depends on who it is shared with. If it is shared with your organization, any full member of your Slack workspace can mention it, with limited features until they link. If it is shared with your team or certain people, only they can use it. Slack guests, Slack Connect channels and other workspaces can’t use a Team Bot.",
        },
        {
          type: "p",
          text: "In a Slack thread, the Bot acts for the teammate who mentioned it, and can hand work to that person’s own Bots.",
        },
      ],
    },
    {
      id: "analytics-and-plans",
      title: "Analytics and plan availability",
      blocks: [
        {
          type: "p",
          text: "Grok Bot 1.0 (November 11, 2026) added Bot settings and analytics to manage what a Team Bot knows and see how your team uses it. The owner and Managers reach the Bot’s access, channels, Knowledge and usage from Manage, the wrench icon in its details.",
        },
        {
          type: "p",
          text: "Release 1.7.0 (December 3, 2026) notes that where a Team Bot’s Analytics shows Hours saved, it adds Unique users and New users cards beside it. Enterprise teams also get a Grok Bot source on the Conversation Insights page of the Analytics dashboard, which groups Bot conversations by Type of Work and Level of Automation.",
        },
        {
          type: "table",
          headers: ["Requirement", "What the docs say"],
          rows: [
            ["Plan", "A Team or Enterprise plan. On The X Subscription, team seats are Premium, Super or Ultra; Plus isn’t available for teams."],
            ["People", "At least one other person on your team."],
            ["Where it runs", "In the cloud. A Bot that runs on your own computer stays personal."],
            ["Launch status", "Team Bots launched in public beta on Teams and Enterprise plans on September 28, 2026."],
          ],
        },
      ],
    },
    {
      id: "build-one",
      title: "How to build and share a Team Bot",
      blocks: [
        {
          type: "p",
          text: "Everyone you share the Bot with can use what you add to it. Add only the apps, secrets, skills and files they may use.",
        },
        { type: "h3", text: "Create it" },
        {
          type: "ul",
          items: [
            "Choose + in the sidebar, then Create a Bot, and give it a name.",
            "Tell it what job it does for the team. A sentence is enough.",
            "Follow its setup: plugins, the apps it connects to, secrets, skills and files. Until you publish, it is a Draft only you can see.",
            "When the Bot says it’s ready, choose Publish. Teammates can then find it under Browse Team Bots.",
          ],
        },
        { type: "h3", text: "Share it" },
        {
          type: "ul",
          items: [
            "Choose Share at the top right of the Bot’s chat.",
            "Under Who has access, choose your team, Everyone in your organization, or People you invite.",
            "Open someone’s role and choose Manager to make them a Manager.",
            "Choose Copy link to send a link. A Team Bot’s link opens the same Bot for everyone.",
            "To stop sharing, choose Only you. Only the owner can stop sharing.",
          ],
        },
        { type: "h3", text: "Find, change or delete it" },
        {
          type: "p",
          text: "Teammates choose + then Browse Team Bots (or Cmd/Ctrl+K on desktop) and Add to keep a Bot in the sidebar. The list starts with Popular Bots, and Team approved marks Bots a team admin approved.",
        },
        {
          type: "p",
          text: "The owner and Managers change a Team Bot from its details: Plugins, Secrets, Skills, Files and About. Only the owner can delete it, and deleting it removes everyone’s chats with it for the whole team.",
        },
        {
          type: "p",
          text: "Note the difference from templates: a Team Bot link opens one shared Bot, while sharing a Bot template gives each person their own copy. See the templates guide for that route.",
        },
      ],
    },
    {
      id: "pre-built-team-bots",
      title: "Pre-built Team Bots from SpaceXSI",
      blocks: [
        {
          type: "p",
          text: "The Team Bots launch post offered four pre-built Team Bots, each with an Add to Grok Bot button, for sales, product management, marketing and data analytics. Descriptions below are from that post.",
        },
        {
          type: "table",
          headers: ["Team Bot", "Area", "What the official description says it does"],
          rows: [
            ["Customer Bot", "Sales and customer success", "A shared Bot for one customer account. Keeps the AE, CSM, SA and Sales Leader on the same page, posts a weekday morning brief, and drafts each person’s next move."],
            ["EPD Teammate", "Product and engineering", "Coordinates an EPD team’s project or feature. Keeps up with the project’s Slack channels, files clear bugs in Linear, and runs cloud coding agents that return verified PRs."],
            ["Marketing Bot", "Marketing", "Reviews any artifact against your brand guidelines and latest messaging, and takes approved website and SEO changes from review to preview and sign-off."],
            ["Data Bot", "Data analytics", "Answers one-off data questions from your warehouse with read-only queries, clear metric definitions and charts, and remembers corrections and confirmations."],
          ],
        },
        { type: "h3", text: "How SpaceXSI uses Team Bots internally" },
        {
          type: "ul",
          items: [
            "Sales accounts: every major account has a dedicated Team Bot shared by the AE, CSM, solutions architect and sales leader. Each night it reviews news, calls, docs and Slack threads, then posts a morning briefing in the account’s channel.",
            "Data Bot: uses shared, read-only credentials to query approved tables, and draws on a skills library the data team built over two years for more than 45,000 tables. SpaceXSI estimates it handled about 70 hours of work in one week that would otherwise have gone to the data science team.",
            "Sales deal cycle: Account Intel Bot, Quote Bot and Deal Bot each cover one part of the cycle. They act with each user’s permissions, and some actions are reserved for specialist Bots, so a rep cannot use Quote Bot to approve their own discount.",
          ],
        },
        {
          type: "quote",
          text: "“We built a Team Bot in 24 hours to automate this, saving our customers over $120,000 from hundreds of policies.” — Dakotah Rice, CEO, Harper (from the Team Bots launch post)",
        },
      ],
    },
    {
      id: "best-practices",
      title: "Best practices",
      blocks: [
        { type: "h3", text: "From the official docs" },
        {
          type: "ul",
          items: [
            "Give each Team Bot one job, and name it for that job.",
            "Add only the apps, secrets and files that everyone you share it with may use.",
            "Add a second Manager, so suggestions don’t wait on one person.",
            "Share an account only when it holds nothing sensitive.",
            "Admins: set Bot sharing to Admins only if Team Bots should be reviewed before teammates use them, and keep Allow Shared Logins off unless a Bot should act through one Manager’s account.",
          ],
        },
        {
          type: "h3",
          text: "From “Best practices for building team Bots”",
          href: "https://grok.com/guides/bot/best-practices-for-building-team-bots",
        },
        {
          type: "p",
          text: "Eric Zakariasson’s guide, written after building what he calls the most popular Team Bot at SpaceXSI (an account-provisioning Bot), gives five steps:",
        },
        {
          type: "ul",
          items: [
            "Turn your API into an MCP server, and put hard guardrails in the server itself: per-user limits, allowed domains and approval flows for risky actions. Log every action and let the Bot read the logs.",
            "Give it onboarding, such as an /onboarding skill that greets the user, explains what it can do and asks them to connect the right app.",
            "Store behavior and style as skills.",
            "Dogfood by asking the Bot to simulate a new user and edge cases before real people arrive.",
            "Set up a support channel where a routine answers questions with a /help skill, and a daily routine proposes updates to that skill.",
          ],
        },
        {
          type: "p",
          text: "His summary: you can’t one-shot a great Team Bot. Ship something small, dogfood it, and build the feedback loop early.",
        },
        { type: "h3", text: "This guide’s advice" },
        {
          type: "ul",
          items: [
            "Start a new Team Bot on read-only tasks and drafts. Keep sending, publishing and changes to shared systems behind approval until you trust its work.",
            "Check every file and secret before you share. Assume every teammate will see what it can reach.",
            "Treat the Review learnings queue like code review. One approved lesson changes answers for everyone.",
            "Watch the Bot’s analytics after launch, and retire Bots nobody uses rather than letting them pile up.",
          ],
        },
        {
          type: "h3",
          text: "Running several Bots as a team",
          href: "https://grok.com/guides/bot/how-i-run-multiple-teams-of-grok-bots",
        },
        {
          type: "p",
          text: "A second guide by Eric Zakariasson describes an experimental pattern: one channel per project, a roster of Bots in it, and a Projects Manager Bot that keeps Projects and Tasks databases in Notion up to date. His staffing rules are to reuse existing Bots first, propose at most five besides the PM, and create a new Bot only after he says yes. Blocked tasks get marked Blocked and he is pinged in the channel.",
        },
      ],
    },
  ],
  sources: [
    { label: "Team Bots: shared AI teammates that learn as they work (news)", href: "https://grok.com/news/team-bots" },
    { label: "Introducing Grok Bot 1.0 (news)", href: "https://grok.com/news/grok-bot-1-0" },
    { label: "Team Bots (docs)", href: `${DOCS}/team-bots` },
    { label: "Create and share a Team Bot (docs)", href: `${DOCS}/create-a-team-bot` },
    { label: "Grok Bot for teams and enterprises (docs)", href: `${DOCS}/teams-and-enterprises` },
    { label: "Best practices for building team Bots (guide)", href: "https://grok.com/guides/bot/best-practices-for-building-team-bots" },
    { label: "How I run multiple teams of Grok Bots (guide)", href: "https://grok.com/guides/bot/how-i-run-multiple-teams-of-grok-bots" },
    { label: "Giving every team a data scientist with Grok Bot (news)", href: "https://grok.com/news/data-bot" },
    { label: "Your next sales teammate should be a Grok Bot (news)", href: "https://grok.com/news/grok-bot-sales" },
    { label: "Team plans: workspaces, seats, and invites (docs)", href: "https://docs.grok.com/x-subscription/team-plans" },
    { label: "Grok Bot release notes", href: "https://grok.com/product/bot/changelog" },
  ],
  related: [
    { label: "Templates and the Bot Marketplace", href: "/templates" },
    { label: "Pages", href: "/pages" },
    { label: "Security", href: "/security" },
    { label: "Pricing", href: "/pricing" },
  ],
};
