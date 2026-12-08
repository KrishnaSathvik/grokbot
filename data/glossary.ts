import type { GlossaryTerm } from "@/lib/content/types";

/**
 * Plain-English glossary for /glossary. Alphabetical by term (case-insensitive).
 * Every definition is based on the official page linked in `source`.
 *
 * Checked against the docs on 2026-12-08.
 */

const DOCS = "https://docs.grok.com/grok-bot";
const XSUB = "https://docs.grok.com/x-subscription";
const BUILD = "https://docs.grok.com/build";
const NEWS = "https://grok.com/news";

export const GLOSSARY: GlossaryTerm[] = [
  {
    slug: "at-bot",
    term: "@bot",
    definition:
      "The X account you tag in a post or reply to hand that post to your Grok Bot as a task. @bot replies on X to confirm, and your main Bot does the work in the Grok Bot app. Tagging isn’t available yet for X accounts based in some regions, including the UK, the EU and Australia.",
    aliases: ["Tag on X"],
    seeAlso: ["/features"],
    source: { label: "Tag @bot on X", href: `${DOCS}/tag-on-x` },
  },
  {
    slug: "action-recording",
    term: "Action Recording",
    definition:
      "An Enterprise setting that records what Bots did, such as tool calls, shell commands, browser navigations and routine runs, as sanitized metadata. Events go to your own collector through OpenTelemetry Export, not to the Audit Log page.",
    seeAlso: ["/security"],
    source: { label: "Action recording", href: `${DOCS}/teams-and-enterprises#action-recording` },
  },
  {
    slug: "additional-usage",
    term: "Additional Usage",
    definition:
      "On The X Subscription, any first-party usage beyond a seat’s included weekly usage, plus any third-party model usage in Grok Build. It is paid from prepaid credit bought with top-ups.",
    seeAlso: ["/trust-and-cost"],
    source: { label: "Usage limits", href: `${XSUB}/usage-limits` },
  },
  {
    slug: "agent-email",
    term: "Agent Email",
    definition:
      "One email address at mail.grokbot.com that you can claim for your Bots to receive, read and send mail from. You can’t rename or delete it, and mail a Bot writes on its own, such as from a routine, waits as a draft until you press Send. On a team, an admin has to turn it on first.",
    aliases: ["Bot email address"],
    seeAlso: ["/features", "/routines"],
    source: { label: "Give your Bots an email address", href: `${DOCS}/computer-and-apps#give-your-bots-an-email-address` },
  },
  {
    slug: "agents-window",
    term: "Agents Window",
    definition:
      "The main interface for coding with agents in the Grok Build desktop app. SpaceXSI rewrote it for the Grok Build launch so it loads faster and handles many agents in parallel.",
    seeAlso: ["/developers"],
    source: { label: "Cursor is now Grok Build", href: `${NEWS}/cursor-is-now-grok-build` },
  },
  {
    slug: "allow-once",
    term: "Allow once",
    definition:
      "A button on an approval card that lets the Bot do the proposed action now without saving a rule. Some cards show Allow instead, for example when there is no rule to offer.",
    seeAlso: ["/security"],
    source: { label: "Review an action", href: `${DOCS}/approvals-security-and-privacy#review-an-action` },
  },
  {
    slug: "always-allow",
    term: "Always allow",
    definition:
      "A button on an approval card that does the action now and saves an Allow rule to your Custom Rules, so similar actions run on their own next time. The same label also appears in the local-computer setting, where it lets Bots run commands on your machine without asking.",
    seeAlso: ["/security"],
    source: { label: "Review an action", href: `${DOCS}/approvals-security-and-privacy#review-an-action` },
  },
  {
    slug: "approval-card",
    term: "Approval card",
    definition:
      "A card in the chat that shows an action a Bot wants to take, with its details, and waits for your answer. Cards raised by background work, such as a routine, expire after 30 minutes; cards in a chat you started wait for you.",
    seeAlso: ["/security", "/trust-and-cost"],
    source: { label: "Approvals, security, and privacy", href: `${DOCS}/approvals-security-and-privacy` },
  },
  {
    slug: "ask-first",
    term: "Ask first",
    definition:
      "A Custom Rule that always stops a matching action for your approval. If an Ask first rule and an Allow automatically rule both match, Ask first wins.",
    seeAlso: ["/security"],
    source: { label: "Configure Auto Review", href: `${DOCS}/approvals-security-and-privacy#configure-auto-review` },
  },
  {
    slug: "auto-review",
    term: "Auto Review",
    definition:
      "The model-based check that runs before a Bot runs a command, uses an app or acts on its computer. It is on by default, lets most actions run, and has the Bot ask you first when one needs your OK.",
    aliases: ["Auto-review"],
    seeAlso: ["/security", "/how-it-works"],
    source: { label: "Configure Auto Review", href: `${DOCS}/approvals-security-and-privacy#configure-auto-review` },
  },
  {
    slug: "auto-top-up",
    term: "Auto Top-up",
    definition:
      "An optional setting that charges your saved payment method when your prepaid credit drops below a threshold you choose. It is off unless you turn it on, and switching to The X Subscription doesn’t turn it on for you.",
    seeAlso: ["/trust-and-cost"],
    source: { label: "Prepaid balance and automatic top-ups", href: `${XSUB}/prepaid-balance` },
  },
  {
    slug: "bot",
    term: "Bot",
    definition:
      "A durable AI teammate in Grok Bot with a name, a job, its own conversation and memory, and access to a shared cloud computer. The docs suggest giving most Bots one clear job.",
    seeAlso: ["/how-it-works", "/bots"],
    source: { label: "Create and manage Bots", href: `${DOCS}/bots` },
  },
  {
    slug: "bot-template",
    term: "Bot template",
    definition:
      "A shareable copy of a Bot’s configuration that someone else adds to their own account. They never get your computer, logins or conversation history, and a public template link exposes the Bot’s identity, description, skills and routines.",
    aliases: ["Template"],
    seeAlso: ["/templates", "/bots"],
    source: { label: "Share a Bot", href: `${DOCS}/bots#share-a-bot` },
  },
  {
    slug: "cloud-agents",
    term: "Cloud Agents",
    definition:
      "Grok Build’s coding agents that run on their own cloud computers. A Bot can hand coding work to a Cloud Agent and attach the files from its final report to its reply; team admins can switch this off.",
    seeAlso: ["/developers"],
    source: { label: "Results from Cloud Agents", href: `${DOCS}/files-and-results#results-from-cloud-agents` },
  },
  {
    slug: "cloud-computer",
    term: "Cloud computer",
    definition:
      "The persistent hosted computer, with a browser, command line and files, that all of your Bots share. It is assigned to your user account, so anything on it is available to every Bot you run.",
    aliases: ["Bot’s computer"],
    seeAlso: ["/how-it-works", "/security"],
    source: { label: "Use the computer and apps", href: `${DOCS}/computer-and-apps` },
  },
  {
    slug: "connector",
    term: "Connector",
    definition:
      "A connected app, such as Gmail, Slack or Notion, that lets a Bot work in a service directly instead of through its website. It acts with the account you authorize, and it is available to every Bot on your account.",
    aliases: ["App", "Connected app"],
    seeAlso: ["/plugins"],
    source: { label: "Connect an app", href: `${DOCS}/computer-and-apps#connect-an-app` },
  },
  {
    slug: "credit-grant",
    term: "Credit grant",
    definition:
      "Credit provided by certain promotions, kept separate from your prepaid credit. Grants apply automatically to eligible usage and show their expiry date under Credit grants on the billing page.",
    seeAlso: ["/trust-and-cost"],
    source: { label: "Prepaid balance and automatic top-ups", href: `${XSUB}/prepaid-balance` },
  },
  {
    slug: "custom-connector",
    term: "Custom connector",
    definition:
      "An MCP server you add yourself from Add a custom connector in Connect apps, either as a Remote HTTPS server URL or as a Command that runs on the Bot’s computer. A team’s MCP policy can block it.",
    seeAlso: ["/developers", "/plugins"],
    source: { label: "Connect an app", href: `${DOCS}/computer-and-apps#connect-an-app` },
  },
  {
    slug: "custom-rules",
    term: "Custom Rules",
    definition:
      "Your own plain-English Auto Review rules, each set to Ask first or Allow automatically. You can have up to 20 of each, each up to 1,000 characters, and they apply from every device.",
    seeAlso: ["/security"],
    source: { label: "Configure Auto Review", href: `${DOCS}/approvals-security-and-privacy#configure-auto-review` },
  },
  {
    slug: "deep-link",
    term: "Deep link",
    definition:
      "A grokbot:// link that opens Grok Bot from a shortcut or another app, either on a Bot’s chat with a message ready to send or on a plugin you can add. The text isn’t sent until you send it.",
    seeAlso: ["/developers"],
    source: { label: "Deep links", href: `${DOCS}/deep-links` },
  },
  {
    slug: "draft-card",
    term: "Draft card",
    definition:
      "An editable email or Slack message a Bot prepares for you to review, marked Needs approval, with Send and Discard. Drafting is the default; you can turn it off per Bot with Disable drafts for Bot.",
    seeAlso: ["/security"],
    source: { label: "Review a draft before it is sent", href: `${DOCS}/chat-and-collaboration#review-a-draft-before-it-is-sent` },
  },
  {
    slug: "enforce-auto-review",
    term: "Enforce Auto-review",
    definition:
      "An Enterprise admin switch that stops members from turning Auto Review off. It is off by default, and the docs advise turning it on before relying on team Auto-review rules.",
    seeAlso: ["/security"],
    source: { label: "Enforce auto-review", href: `${DOCS}/teams-and-enterprises#enforce-auto-review` },
  },
  {
    slug: "execution-on-local-computer",
    term: "Execution on local computer",
    definition:
      "The setting that decides whether Bots may run commands on your own Mac or Windows machine: Ask every time (the default), Always allow or Never allow. It is separate from work on the cloud computer, and a team admin can cap it.",
    aliases: ["Execution on this computer"],
    seeAlso: ["/security"],
    source: { label: "Control access to your local computer", href: `${DOCS}/approvals-security-and-privacy#control-access-to-your-local-computer` },
  },
  {
    slug: "grok-build",
    term: "Grok Build",
    definition:
      "SpaceXSI’s coding app for developers and enterprise teams. Cursor was renamed Grok Build on November 30, 2026, and from December 7 people tag @Build instead of @Cursor in apps such as Slack and GitHub.",
    aliases: ["Cursor"],
    seeAlso: ["/developers", "/whats-new"],
    source: { label: "Cursor is now Grok Build", href: `${NEWS}/cursor-is-now-grok-build` },
  },
  {
    slug: "grok-build-token-rate",
    term: "Grok Build token rate",
    definition:
      "A charge of $0.25 per million tokens on eligible third-party model requests for Teams and Enterprise accounts on The X Subscription, on top of the model’s API price. Individual plans don’t pay it, and included models such as Grok are exempt.",
    seeAlso: ["/trust-and-cost"],
    source: { label: "Grok Build token rate", href: `${XSUB}/cursor-token-rate` },
  },
  {
    slug: "grok-build-tui",
    term: "Grok Build TUI",
    definition:
      "The terminal companion to the Grok Build desktop app. It has its own skills, plugins, hooks and a Marketplace tab for installing plugins.",
    seeAlso: ["/developers"],
    source: { label: "Skills, plugins & marketplaces", href: `${BUILD}/features/skills-plugins-marketplaces` },
  },
  {
    slug: "group-chat",
    term: "Group chat",
    definition:
      "A chat with two to six Bots working toward one shared outcome, where you can direct messages with @ and watch handoffs. Approval cards, login requests and email or Slack drafts don’t appear in a group.",
    seeAlso: ["/how-it-works"],
    source: { label: "Start a group chat", href: `${DOCS}/chat-and-collaboration#start-a-group-chat` },
  },
  {
    slug: "handoff",
    term: "Handoff",
    definition:
      "An asynchronous message from one Bot to another. The receiving Bot wakes, handles the request and can reply later, and you can see the handoff in the conversation.",
    seeAlso: ["/how-it-works"],
    source: { label: "Let Bots hand work off", href: `${DOCS}/chat-and-collaboration#let-bots-hand-work-off` },
  },
  {
    slug: "inference-hooks",
    term: "Inference hooks",
    definition:
      "An Enterprise control, in beta, that sends each Grok Bot model request, signed, to an AI security server your organization runs or uses through a vendor. The server allows or denies the request before the model runs.",
    seeAlso: ["/security"],
    source: { label: "Grok Bot inference hooks", href: `${DOCS}/inference-hooks` },
  },
  {
    slug: "library",
    term: "Library",
    definition:
      "A tab in each Bot’s details that lists the pages, files and apps it made and the images, videos and links it sent you, newest first. Things you sent, and files a Cloud Agent returned, aren’t listed.",
    seeAlso: ["/pages"],
    source: { label: "Find a page later", href: `${DOCS}/files-and-results#find-a-page-later` },
  },
  {
    slug: "linked-grok-account",
    term: "Linked Grok account",
    definition:
      "On a legacy plan, an individual SuperGrok, SuperGrok Plus, SuperGrok Heavy or X Premium+ subscription linked to give Grok Bot usage. A link is a usage grant, not a plan, and it is permanent; Grok Bot uses whichever of your plan or link grants more weekly usage.",
    aliases: ["Linked grant", "Link Grok Account"],
    seeAlso: ["/trust-and-cost"],
    source: { label: "Grok Bot FAQ", href: `${DOCS}/faq#which-grok-plans-can-i-link` },
  },
  {
    slug: "local-egress-routing",
    term: "Local egress routing",
    definition:
      "Sending the cloud computer’s web traffic through your own desktop, with Route traffic through this computer, so sites see your device’s IP address. Enterprise admins can require it or turn it off.",
    aliases: ["Route traffic through this computer"],
    seeAlso: ["/security", "/troubleshooting"],
    source: { label: "Route traffic through your desktop", href: `${DOCS}/settings-and-notifications#route-traffic-through-your-desktop` },
  },
  {
    slug: "manager",
    term: "Manager",
    definition:
      "A Team Bot role that can change the Bot’s settings, review what it learns and share it. The owner can also delete the Bot; Collaborators can chat with it and teach it.",
    aliases: ["Owner", "Collaborator"],
    seeAlso: ["/team-bots"],
    source: { label: "Who can do what", href: `${DOCS}/team-bots#who-can-do-what` },
  },
  {
    slug: "marketplace",
    term: "Marketplace",
    definition:
      "The catalog of prebuilt Bots, set up for a job, that you can open and add. Plugins have their own marketplace pages that open in Grok Bot so you can add and sign in.",
    seeAlso: ["/bots", "/plugins"],
    source: { label: "Grok Bot overview", href: `${DOCS}/overview` },
  },
  {
    slug: "mcp",
    term: "MCP",
    definition:
      "Model Context Protocol, the standard way AI tools connect to a service. Grok Bot connects to plugins and custom servers over MCP, using Streamable HTTP, legacy HTTP + SSE or stdio.",
    aliases: ["Model Context Protocol"],
    seeAlso: ["/developers", "/plugins"],
    source: { label: "MCP support", href: `${DOCS}/mcp` },
  },
  {
    slug: "mcp-apps",
    term: "MCP Apps",
    definition:
      "Interactive HTML cards that a remote MCP server can draw inline in the chat, using ui:// resources. They run in a sandboxed frame and display inline only.",
    aliases: ["ui://"],
    seeAlso: ["/developers"],
    source: { label: "Interactive MCP Apps", href: `${DOCS}/mcp` },
  },
  {
    slug: "meetings",
    term: "Meetings",
    definition:
      "The capability that lets a Bot join Google Meet, Zoom or Microsoft Teams calls, take notes, answer in the meeting chat and send a summary afterward. It is available on Team, Enterprise, Ultra and Super plans.",
    seeAlso: ["/team-bots", "/trust-and-cost"],
    source: { label: "Add a Bot to your meetings", href: `${DOCS}/meetings` },
  },
  {
    slug: "memory",
    term: "Memory",
    definition:
      "What a Bot keeps between chats: your preferences, lasting rules, facts about you and a dated log of its work. Each Bot has its own, a few facts like your name and time zone are shared by all your Bots, and you review it by asking in chat.",
    seeAlso: ["/how-it-works"],
    source: { label: "What a Bot remembers", href: `${DOCS}/bots#what-a-bot-remembers` },
  },
  {
    slug: "monthly-additional-usage-limit",
    term: "Monthly additional usage limit",
    definition:
      "A spending cap on paid Additional Usage in a calendar month. Adding prepaid credit doesn’t raise it, so usage can stop at the cap even when credit remains; alerts, by contrast, don’t stop usage.",
    aliases: ["Spending cap"],
    seeAlso: ["/trust-and-cost"],
    source: { label: "Spending caps", href: `${XSUB}/spending-caps` },
  },
  {
    slug: "network-controls",
    term: "Network Controls",
    definition:
      "An Enterprise policy that limits which destinations team computers can reach, from allow-all to an allowlist only. Teams without a policy default to allow-all.",
    aliases: ["Network policy"],
    seeAlso: ["/security"],
    source: { label: "Network policy", href: `${DOCS}/security#network-policy` },
  },
  {
    slug: "okta-fastpass",
    term: "Okta FastPass",
    definition:
      "Okta’s sign-in method that some company policies require. Enterprise teams can install Okta Verify on Grok Bot computers through Team Setup Scripts so Bots can sign in to Okta-protected apps in the computer’s browser.",
    seeAlso: ["/security"],
    source: { label: "Set up Okta Verify and FastPass", href: `${DOCS}/okta-fastpass` },
  },
  {
    slug: "on-demand-usage",
    term: "On-demand usage",
    definition:
      "On legacy plans, usage that continues past the weekly usage limit when on-demand is enabled, billed separately. On The X Subscription, prepaid credit takes its place.",
    seeAlso: ["/trust-and-cost"],
    source: { label: "How much does Grok Bot cost?", href: `${DOCS}/faq#how-much-does-grok-bot-cost` },
  },
  {
    slug: "pages",
    term: "Pages",
    definition:
      "Reports, memos, dashboards, trackers and explainers that a Bot builds for you to read and share, with text, tables, charts and controls. Pages is rolling out gradually and isn’t available on Enterprise teams yet.",
    seeAlso: ["/pages"],
    source: { label: "Pages", href: `${DOCS}/files-and-results#pages` },
  },
  {
    slug: "plugin",
    term: "Plugin",
    definition:
      "A package that adds capabilities to Grok Bot, typically an MCP server plus skills. In Grok Build, plugins can also bundle rules, agents, commands and hooks.",
    seeAlso: ["/plugins", "/developers"],
    source: { label: "How Grok Bot works", href: `${DOCS}/how-grok-bot-works` },
  },
  {
    slug: "prepaid-balance",
    term: "Prepaid balance",
    definition:
      "Credit you buy in advance on The X Subscription to pay for Additional Usage. On a team, seats share the workspace’s prepaid balance.",
    aliases: ["Prepaid credit"],
    seeAlso: ["/trust-and-cost"],
    source: { label: "Prepaid balance and automatic top-ups", href: `${XSUB}/prepaid-balance` },
  },
  {
    slug: "primary-bot",
    term: "Primary Bot",
    definition:
      "Your main point of contact, marked with a star in the sidebar. It checks in with you on its own, coordinates your other Bots, and is the one that offers work proactively. A Team Bot can’t be your primary Bot.",
    seeAlso: ["/how-it-works"],
    source: { label: "Your primary Bot", href: `${DOCS}/bots#your-primary-bot` },
  },
  {
    slug: "private-network",
    term: "Private network",
    definition:
      "Company systems that aren’t on the public internet. Bots can reach them by connecting a Tailscale tailnet, routing through a member’s desktop, or, on Enterprise, installing a networking client with Team Setup Scripts.",
    seeAlso: ["/security"],
    source: { label: "Connect to private networks", href: `${DOCS}/private-networks` },
  },
  {
    slug: "recover-and-reset",
    term: "Recover and Reset",
    definition:
      "Computer controls in Settings → Computer that rebuild your cloud computer from saved data. Bots, files and logins that were saved come back; installed apps, packages and very recent changes may not.",
    seeAlso: ["/troubleshooting"],
    source: { label: "Update, recover, or reset the computer", href: `${DOCS}/computer-and-apps#update-recover-or-reset-the-computer` },
  },
  {
    slug: "routine",
    term: "Routine",
    definition:
      "An instruction that tells one Bot when to run a workflow: on a schedule, when something happens in an app, or when a watched app or page changes. Each run spends usage.",
    seeAlso: ["/routines"],
    source: { label: "Skills and routines", href: `${DOCS}/skills-routines-and-automations` },
  },
  {
    slug: "secure-form",
    term: "Secure Form",
    definition:
      "A form a Bot shows in the chat when a page needs a login, card or other detail only you should give. Your answers go straight into the page and are never shown to the Bot, and you can choose to save them to Vault.",
    seeAlso: ["/security"],
    source: { label: "Secure forms", href: `${DOCS}/vault#secure-forms` },
  },
  {
    slug: "secure-secret-card",
    term: "Secure secret card",
    definition:
      "A masked field a Bot sends when it needs an API key or other secret that isn’t a login or card. The value isn’t written into the chat or shown to the Bot, and it can’t be read back later.",
    seeAlso: ["/security"],
    source: { label: "API keys and other secrets", href: `${DOCS}/vault#api-keys-and-other-secrets` },
  },
  {
    slug: "shadow-mode",
    term: "Shadow Mode",
    definition:
      "The default mode for new inference hook configurations. Requests go to your security server in the background and denials are recorded in the audit log, but nothing is blocked.",
    seeAlso: ["/security"],
    source: { label: "Inference hook modes", href: `${DOCS}/inference-hooks#modes` },
  },
  {
    slug: "shared-connector",
    term: "Shared connector",
    definition:
      "A Team Bot app connection that lets everyone use one account, often a Manager’s. Anyone who talks to the Bot can then act as that account, changes included, and a team admin has to turn on Allow Shared Logins first.",
    seeAlso: ["/team-bots", "/security"],
    source: { label: "Share one account with the team", href: `${DOCS}/create-a-team-bot#share-one-account-with-the-team` },
  },
  {
    slug: "skill",
    term: "Skill",
    definition:
      "A reusable set of instructions for how to do a task: when to use it, the steps, how to check the result and what needs approval. Your private skills are one library shared by all your Bots.",
    seeAlso: ["/skills"],
    source: { label: "Save a skill", href: `${DOCS}/skills-routines-and-automations#save-a-skill` },
  },
  {
    slug: "take-over",
    term: "Take over",
    definition:
      "Handing the cloud computer to you for a step a form can’t do, such as single sign-on, a passkey, a CAPTCHA or a bank card check. You choose Take over or Take control, finish the step, then choose I’m done.",
    aliases: ["Take control"],
    seeAlso: ["/security", "/troubleshooting"],
    source: { label: "Take over for a sensitive step", href: `${DOCS}/computer-and-apps#take-over-for-a-sensitive-step` },
  },
  {
    slug: "teach-a-task",
    term: "Teach a task",
    definition:
      "Where available, a way to demonstrate a browser workflow once from the computer view so the Bot drafts a skill from it. Recording lasts up to ten minutes and doesn’t capture microphone audio.",
    seeAlso: ["/skills"],
    source: { label: "Teach a workflow by demonstration", href: `${DOCS}/skills-routines-and-automations#teach-a-workflow-by-demonstration` },
  },
  {
    slug: "team-bot",
    term: "Team Bot",
    definition:
      "A Bot shared with your team, so everyone works with the same Bot and its one set of apps, secrets, skills and files, while each person’s chat stays private. Team Bots need a Team or Enterprise plan.",
    aliases: ["Shared Bot"],
    seeAlso: ["/team-bots"],
    source: { label: "Team Bots", href: `${DOCS}/team-bots` },
  },
  {
    slug: "team-secrets",
    term: "Team Secrets",
    definition:
      "Enterprise values, such as a license key, that Team Setup Scripts read as environment variables. They never reach Bots directly; the limit is 100 per team, 32 KB per value and 96 KB in total.",
    seeAlso: ["/security"],
    source: { label: "Team secrets", href: `${DOCS}/teams-and-enterprises#team-secrets` },
  },
  {
    slug: "team-setup-scripts",
    term: "Team Setup Scripts",
    definition:
      "Enterprise manifests of install scripts that run on every team computer so the same tools are present everywhere. Members don’t see them in the app.",
    seeAlso: ["/security"],
    source: { label: "Team setup scripts", href: `${DOCS}/teams-and-enterprises#team-setup-scripts` },
  },
  {
    slug: "the-x-subscription",
    term: "The X Subscription",
    definition:
      "One subscription covering Grok, Grok Build and X, launched October 12, 2026, with Free, Plus, Premium, Super and Ultra plans. Grok Bot is included on Premium, Super and Ultra. Existing plans continue unless you switch.",
    seeAlso: ["/trust-and-cost"],
    source: { label: "What is The X Subscription?", href: `${XSUB}/overview` },
  },
  {
    slug: "top-up",
    term: "Top-up",
    definition:
      "Adding prepaid credit to your account, either once with Buy credits or automatically with Auto Top-up. That credit pays for Additional Usage.",
    seeAlso: ["/trust-and-cost"],
    source: { label: "Prepaid balance and automatic top-ups", href: `${XSUB}/prepaid-balance` },
  },
  {
    slug: "trigger",
    term: "Trigger",
    definition:
      "What starts a routine: a schedule, an event in Slack, GitHub, Microsoft Teams, Linear, Sentry, PagerDuty or Gmail, mail to your Bot’s address, a webhook, or a watched change. You describe it in plain words and the Bot picks the trigger.",
    seeAlso: ["/routines"],
    source: { label: "Routine triggers", href: `${DOCS}/routine-triggers` },
  },
  {
    slug: "unification",
    term: "Unification",
    definition:
      "Combining eligible Grok Build (Cursor) and Grok accounts, and optionally an X account, under one X Subscription workspace, plan and bill. It is optional, but once completed it is permanent and Support can’t undo it.",
    aliases: ["Unify"],
    seeAlso: ["/trust-and-cost"],
    source: { label: "How to unify accounts", href: `${XSUB}/unify-accounts` },
  },
  {
    slug: "usage-limit-reset",
    term: "Usage limit reset",
    definition:
      "A one-time reset that brings your weekly usage back to 0% right away. The warning at your weekly limit offers one, because using a reset early gives up the usage you had left that week. Referring a friend can earn a free reset.",
    seeAlso: ["/trust-and-cost"],
    source: { label: "Use a usage limit reset", href: `${DOCS}/settings-and-notifications#use-a-usage-limit-reset` },
  },
  {
    slug: "vault",
    term: "Vault",
    definition:
      "Where you save logins, cards and contact info so Bots can sign in and check out without seeing your passwords. It covers your whole account, so every one of your Bots can use what you save.",
    seeAlso: ["/security"],
    source: { label: "Vault and secure sign-in", href: `${DOCS}/vault` },
  },
  {
    slug: "watch",
    term: "Watch",
    definition:
      "A routine trigger that checks an app or web page on an interval, every 10 minutes by default, and starts a run when it finds the change you asked about. Web pages are checked no more often than every 15 minutes, up to 5 pages in all.",
    aliases: ["Watch an app or web page"],
    seeAlso: ["/routines"],
    source: { label: "Watch an app or web page", href: `${DOCS}/routine-triggers#watch-an-app-or-web-page` },
  },
  {
    slug: "webhook-trigger",
    term: "Webhook trigger",
    definition:
      "A routine trigger with its own URL and key. Another service starts a run by sending an HTTP POST with the key in an Authorization header; a 200 response means the request was accepted, not that the run finished.",
    seeAlso: ["/routines", "/developers"],
    source: { label: "Webhooks", href: `${DOCS}/routine-triggers#webhooks` },
  },
  {
    slug: "weekly-shared-pool",
    term: "Weekly shared pool",
    definition:
      "The usage included with each paid seat on The X Subscription, shared across Grok, Grok Bot and Grok Build rather than split per product. Higher tiers include larger pools, and usage past it is Additional Usage.",
    aliases: ["Weekly usage limit"],
    seeAlso: ["/trust-and-cost"],
    source: { label: "Usage limits", href: `${XSUB}/usage-limits` },
  },
  {
    slug: "x-chat",
    term: "X Chat",
    definition:
      "Chat in the X app and on x.com where you can talk to the same Bots you use in the Grok Bot app. Support is rolling out gradually and needs a plan that includes Grok Bot.",
    seeAlso: ["/features"],
    source: { label: "Chat in X Chat", href: `${DOCS}/chat-and-collaboration#chat-in-x-chat` },
  },
];
