import type { ReferenceDoc } from "@/lib/content/types";

const MARKETPLACE = "https://grok.com/marketplace";

export const TEMPLATES_DOC: ReferenceDoc = {
  href: "/templates",
  eyebrow: "Templates",
  title: "Bot templates and the Bot Marketplace",
  seoTitle: "Grok Bot Templates and Marketplace: Share and Import Bots",
  description:
    "How to share a Grok Bot as a template, add one with Add to Grok Bot, read a Bot Marketplace listing, and import community templates safely.",
  ogTitle: "Grok Bot templates, explained",
  ogDescription:
    "Share links, Add to Grok Bot, the 94-listing Bot Marketplace, and a checklist for importing templates safely.",
  intro:
    "A template shares a Bot as a recipe, not a clone. The person who adds it gets their own copy, built from the original’s instructions, skills, routines and plugins, but never its computer, logins or conversations. This page covers how to share and add templates, what the official Bot Marketplace holds, and how to vet a template before you let it near your accounts.",
  checkedAt: "2026-12-08",
  sections: [
    {
      id: "what-a-template-is",
      title: "What a template is",
      blocks: [
        {
          type: "p",
          text: "Matt Palmer’s official guide describes a template as a collection of skills, memories and plugins that lets you share your Bots with others and use Bots others have made. His analogy: a template is the recipe, not the meal. The person who adds it makes their own version, which may differ from yours.",
        },
        {
          type: "p",
          text: "According to the docs, adding a shared template creates a copy on the recipient’s account. They never get your computer, logins or conversation history.",
        },
        {
          type: "table",
          headers: ["Comes with the template", "Left out"],
          rows: [
            ["The Bot’s instructions, identity and description", "Your computer, logins and conversation history"],
            ["Relevant memories and skills", "Personal or internal memories (excluded by default, per the guide)"],
            ["Routines (the triggers for when it runs on its own)", "Secrets and private skills"],
            ["First-party plugins", "Non-standard plugins such as custom MCP servers, scripts and custom code"],
          ],
        },
        {
          type: "p",
          text: "Plugins from the original still need to be reinstalled or reconnected on the new copy. For anything custom, the guide suggests having the Bot write setup instructions into the template so the next person can recreate the flow.",
        },
        {
          type: "p",
          text: "A template is different from a Team Bot. A Team Bot link opens one shared Bot for everyone; a template link gives each person their own copy.",
        },
      ],
    },
    {
      id: "share-a-template",
      title: "Sharing a Bot as a template",
      blocks: [
        {
          type: "ul",
          items: [
            "Click the Bot’s name at the top of the chat to open its details, choose Share, then Create a copy. The Bot builds a template and posts it in the chat.",
            "Choose Publish on the template card, then Copy link.",
            "Send the link. The recipient opens a preview and can choose Add to Grok Bot. They need the Grok Bot app to finish adding it.",
            "On iPhone and Android, open the Bot’s menu and choose Share as Template.",
          ],
        },
        {
          type: "p",
          text: "After publishing, the same Share menu offers View template details, Update template to push your latest changes, and Delete Template to turn off the link. Deleting the Bot also deletes any template you shared from it.",
        },
        { type: "h3", text: "Public and team-only links" },
        {
          type: "p",
          text: "A new template link is public. A public link can be opened by anyone who has it and exposes the Bot’s shared configuration: its identity, description, skills and routines. A team-only link opens only for members of your team.",
        },
        {
          type: "p",
          text: "The docs say to remove API keys, internal URLs, customer data, and anything else you would not put in a public document before you share.",
        },
        {
          type: "p",
          text: "Admins on Teams and Enterprise plans control whether members can publish templates publicly. Enterprise teams start with public sharing off; other teams start with it allowed. When it is blocked, publishing shows “Your team doesn’t allow public templates” or “Template sharing is turned off”.",
        },
      ],
    },
    {
      id: "add-a-template",
      title: "Adding a template: Add to Grok Bot",
      blocks: [
        {
          type: "p",
          text: "Open a template link or a Marketplace listing and choose Add to Grok Bot. The link opens in the Grok Bot app, where you review the context and integrations before choosing to add the Bot. The docs also describe a gallery reached from Connect apps, then Bot templates, where you open a template and choose Import Bot.",
        },
        {
          type: "p",
          text: "Shared templates are created by other users, not by Grok Bot. Adding one accepts the third-party bot terms shown at that point.",
        },
        {
          type: "p",
          text: "The official guides site also has a template gallery page that lists 56 ready-made Bots in nine groups: General, Sales, Marketing, Customer Success & Support, Recruiting & People, Operations & Finance, Product, Engineering, and Life & Leverage.",
        },
      ],
    },
    {
      id: "marketplace",
      title: "The official Bot Marketplace",
      blocks: [
        {
          type: "p",
          text: "The Bot Marketplace at grok.com/marketplace describes itself as ready-made Bots from the Grok Bot team and the people who use it. On December 8, 2026 it held 94 listings. A listing can sit in more than one category, so the counts below add up to more than 94.",
        },
        {
          type: "table",
          headers: ["Category", "Listings"],
          rows: [
            ["From Grok Bot Team", "56"],
            ["Marketing", "27"],
            ["Sales", "23"],
            ["Personal", "15"],
            ["Engineering", "8"],
            ["Product", "8"],
            ["Design", "6"],
            ["Operations", "5"],
            ["Recruiting & People", "2"],
          ],
        },
        {
          type: "p",
          text: "Featured listings on that date were dr eggbot, Overheard, Tradbot and Projects Manager. Two Bots the docs point to by name are dr eggbot, which asks a few questions and then sets up Bots for you, one job each, and tinkabot, which wraps an API in a plugin made of an MCP server and skills.",
        },
        {
          type: "p",
          text: "The corpus this guide checks against does not describe a process for submitting a Bot to the Marketplace, so this page doesn’t cover one.",
        },
      ],
    },
    {
      id: "reading-a-listing",
      title: "What a Marketplace listing shows",
      blocks: [
        {
          type: "p",
          text: "Each listing has a name and short description, Add to Grok Bot and Copy link buttons, the maker’s name, its categories, and counts of playbooks, jobs and apps. Below that are four sections. The examples are from the Email Inbox Manager listing.",
        },
        {
          type: "table",
          headers: ["Section", "What it is", "Example from Email Inbox Manager"],
          rows: [
            ["What it already knows", "The Bot’s standing instructions: its job, what is not its job, and how first and later runs go.", "Its job is to sort mail into Needs you, Waiting on others, FYI and Archive. Not its job: cold outreach or bulk sends; it archives and never deletes."],
            ["Playbooks it can run", "Skills, each with a note on when it is used.", "Six playbooks, including getting started, triage, drafts and cleanup."],
            ["Jobs that run on their own", "Routines, with their schedule.", "Inbox sweep, End-of-day review and Voice tune-up, each marked Disabled by default."],
            ["Apps it can use", "Connectors, with what each is used for and whether it is optional.", "Gmail or Outlook, plus Slack as optional context."],
          ],
        },
        {
          type: "p",
          text: "Read all four sections before adding a Bot. Together they tell you what it will try to do, when it will act without being asked, and which of your accounts it will want.",
        },
      ],
    },
    {
      id: "import-safely",
      title: "Checklist: importing a community template safely (this guide’s advice)",
      blocks: [
        {
          type: "p",
          text: "The official guide’s own warning is to be very careful about what you install, to view the details, and to evaluate templates the way you would evaluate skills or software. The checklist below is this guide’s advice on how to do that.",
        },
        {
          type: "ul",
          items: [
            "Treat the instructions as untrusted text. Read “What it already knows” and every playbook for anything that sends, deletes, buys, shares or posts, or that points to links and addresses you don’t recognize.",
            "Check who made it. “From Grok Bot Team” listings are official; others come from community members. Either way, read the details.",
            "Review the apps. Connect only the ones the job needs, and prefer accounts sized to the task over your main admin account.",
            "Review the routines. Note each schedule and what it does. Keep them off until you have run the Bot by hand and liked the results.",
            "Run it once manually on low-stakes data. Ask the Bot to explain what it would do before it does it.",
            "Keep sending, publishing, purchasing, deletion and production changes behind approval. Prefer Allow once over Always allow at first.",
            "Never paste credentials into chat. Use the Bot’s secure secret request instead.",
            "Look for custom MCP servers or scripts the template expects. They don’t come with it, so find out where they come from before installing them.",
            "Revisit after a week. Remove apps it never used and adjust routines before you rely on it.",
          ],
        },
      ],
    },
    {
      id: "publishing-well",
      title: "Publishing a template others can use",
      blocks: [
        {
          type: "p",
          text: "If you share your own Bot, the official guide’s advice is to think through exactly what someone would need to recreate your flow, especially API keys and custom MCP servers, and to have the Bot encode setup instructions for them.",
        },
        {
          type: "ul",
          items: [
            "Check View template details before you publish, and again after each Update template.",
            "Start with a team-only link if the Bot touches internal systems.",
            "Ship routines turned off where you can, and say in the description what each one does.",
            "Write a clear “not my job” line, as the Email Inbox Manager listing does, so people know the Bot’s limits.",
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Templates for Grok Bot (guide)", href: "https://grok.com/guides/bot/templates-for-grok-bot" },
    { label: "Start from a template (guide gallery)", href: "https://grok.com/guides/bot/templates" },
    { label: "Create and manage Bots: Share a Bot (docs)", href: "https://docs.grok.com/grok-bot/bots" },
    { label: "Grok Bot for teams and enterprises: Public template sharing (docs)", href: "https://docs.grok.com/grok-bot/teams-and-enterprises" },
    { label: "How Grok Bot works (docs)", href: "https://docs.grok.com/grok-bot/how-grok-bot-works" },
    { label: "Bot Marketplace", href: MARKETPLACE },
    { label: "Email Inbox Manager (Marketplace listing)", href: `${MARKETPLACE}/bots/email-inbox-manager` },
  ],
  related: [
    { label: "Browse Bots", href: "/bots" },
    { label: "Collections", href: "/collections" },
    { label: "Team Bots", href: "/team-bots" },
    { label: "Security", href: "/security" },
  ],
};
