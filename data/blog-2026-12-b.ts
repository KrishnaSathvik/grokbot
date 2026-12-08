import type { BlogPost } from "./blog";

const DATE = "2026-12-08";

/** December 2026 batch B: skills, routines, plugins, custom MCP servers and Team Bots. */
export const BLOG_DEC_B: BlogPost[] = [
  // ---------------------------------------------------------------------------
  // 1. Skills
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-skills-guide",
    title: "Grok Bot Skills: A Complete Guide",
    seoTitle: "Grok Bot Skills: How to Create, Teach and Share Them",
    description:
      "What a Grok Bot skill is, how to save one from a finished task, teach one by demonstration, share it with your team, and write one that holds up.",
    ogTitle: "Grok Bot Skills: A Complete Guide",
    ogDescription: "Save a method once, reuse it across Bots, and share it with your team.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Skills",
    group: "workflow",
    related: [
      { href: "/skills", label: "Skills library" },
      { href: "/routines", label: "Routines" },
      { href: "/team-bots", label: "Team Bots" },
      { href: "/bots", label: "Bot Marketplace" },
    ],
    blocks: [
      {
        type: "p",
        text: "A Grok Bot that does a task well once has proved very little. A Bot that does it the same way every Monday, for every account, without being re-briefed, is doing real work. Skills are how you get from the first to the second.",
      },
      {
        type: "p",
        text: "This guide covers what a skill is, the three ways to make one, how skills are shared, and what separates a skill that holds up from one that quietly drifts. Everything product-specific comes from SpaceXSI’s documentation, linked at each heading.",
      },
      {
        type: "h2",
        text: "What a skill is (and is not)",
        href: "https://docs.grok.com/grok-bot/skills-routines-and-automations",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "The docs define a skill as a reusable set of instructions for how to do a task. It captures steps, decision rules, expected output, and safety boundaries. A routine is the other building block: it tells one Bot when to run a workflow, on a schedule or when something happens in an app.",
      },
      {
        type: "p",
        text: "Put simply, a skill is the how and a routine is the when. A skill does nothing on its own until someone, or a routine, asks a Bot to use it.",
      },
      {
        type: "p",
        text: "A skill is also not memory. Memory holds lasting facts and preferences, like your time zone or “always ask before you send an email.” A skill holds a method. If you catch yourself explaining the same sequence of steps twice, that sequence belongs in a skill.",
      },
      {
        type: "h2",
        text: "The six things a useful skill states",
        href: "https://docs.grok.com/grok-bot/skills-routines-and-automations#save-a-skill",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "SpaceXSI’s docs list what a useful skill should say. It is a good checklist to paste into your request when you ask a Bot to save one.",
      },
      {
        type: "ul",
        items: [
          "When to use it",
          "Required inputs and access",
          "The sequence of work",
          "How to validate the result",
          "What to return",
          "What requires approval",
        ],
      },
      {
        type: "p",
        text: "The last two items are the ones people skip. “What to return” stops the Bot from inventing a new format each time. “What requires approval” is where you write down that customer contact, publishing or deleting always waits for you.",
      },
      {
        type: "h2",
        text: "Way 1: save a skill from a finished task",
        href: "https://docs.grok.com/grok-bot/skills-routines-and-automations#save-a-skill",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "The docs recommend a simple order: start with a one-time task, make it reliable, save the method as a skill, and only then automate it. In practice, you do the task with the Bot in chat, correct it until the result is right, and then ask it to save what worked.",
      },
      {
        type: "quote",
        text: "Save the process we just used as a skill called “Weekly account health.” Include the source systems, risk definitions, output format, and the rule that customer contact always requires approval.",
      },
      {
        type: "p",
        text: "That prompt is the docs’ own example. Notice that it names the skill, lists the inputs, and spells out the approval rule. A vaguer “save this as a skill” works, but you get a vaguer skill.",
      },
      {
        type: "h2",
        text: "Way 2: teach a task by demonstration",
        href: "https://docs.grok.com/grok-bot/skills-routines-and-automations#teach-a-workflow-by-demonstration",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Some workflows are easier to show than to describe, like a sequence of clicks in a web app with no connector. Where Teach a task is available, you can record it.",
      },
      {
        type: "ul",
        items: [
          "Open a one-to-one chat with the Bot and its computer view.",
          "Choose Teach a task and describe the result you are about to demonstrate.",
          "Perform the workflow once, then stop the recording.",
          "Review the skill the Bot creates, and test it on a safe example before scheduling it.",
        ],
      },
      {
        type: "p",
        text: "The docs set clear limits. Teaching records visible computer interaction for up to ten minutes and does not record microphone audio. Avoid exposing secrets while recording; use the secure handoff flow for credentials instead.",
      },
      {
        type: "p",
        text: "The docs also call the learned skill a draft. One demonstration shows the happy path. Add the decision rules, failure handling and approval points yourself. The feature may be enabled gradually; if you don’t see the control, ask the Bot to write the skill from written instructions and the completed task.",
      },
      {
        type: "h2",
        text: "Way 3: start from a packaged skill or a template",
        href: "https://docs.grok.com/grok-bot/bots#add-a-bot-from-a-template",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Connect apps in the sidebar is where you discover and install supported apps and packaged skills. Bot templates are another route. A template carries the Bot’s skills and routines with it, so adding one gives you a working set of methods to read, keep or edit.",
      },
      {
        type: "p",
        text: "The official Bot Marketplace makes this visible. Each listing has a section called “Playbooks it can run,” which lists the skills the Bot ships with, each with a one-line description of when it applies.",
      },
      {
        type: "h2",
        text: "Example: the playbooks inside Email Inbox Manager",
        href: "https://grok.com/marketplace/bots/email-inbox-manager",
        badge: "MARKETPLACE",
      },
      {
        type: "p",
        text: "Email Inbox Manager, from the Grok Bot team, is a good study in how to split a job into skills. Its listing shows six playbooks:",
      },
      {
        type: "table",
        headers: ["Playbook", "What its description says it is for"],
        rows: [
          ["inbox-manager-getting-started", "The owner’s first message: connect email, run the first pass, set up VIPs, voice, rules and routines"],
          ["inbox-manager-triage", "Every pass over the inbox, in chat or in a routine, sorting into Needs you, Waiting on others, FYI and Archive"],
          ["inbox-manager-drafts", "Before any reply or nudge: context check, draft in the owner’s voice, send only on a yes"],
          ["inbox-manager-context", "Before every draft, and when the owner asks who a sender is"],
          ["inbox-manager-cleanup", "Before archiving anything: propose batches, ask for a yes, apply, log, and undo"],
          ["inbox-manager-follow-ups", "Find replies owed, draft nudges, run the end-of-day review"],
        ],
      },
      {
        type: "p",
        text: "Three patterns are worth copying. Each skill has one job. Each description starts with when to use it, which is what a Bot reads to decide whether the skill applies. And the risky actions, sending and archiving, each have their own skill with the approval step written in.",
      },
      {
        type: "p",
        text: "Other listings follow the same shape. tinkabot, which wraps an API into a plugin, runs three playbooks: wrap-api-as-plugin, prove-plugin-local and publish-cursor-plugin. The last one is gated: per its listing, the approve step still blocks submission.",
      },
      {
        type: "h2",
        text: "Where skills live and who can use them",
        href: "https://docs.grok.com/grok-bot/skills-routines-and-automations#save-a-skill",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Private skills are one library shared by all your Bots. A Bot may still need the relevant app or login to use one. If a Bot can’t find a private skill, open Connect apps, select the connected count next to the title, and enable it for that Bot under Private skills.",
      },
      {
        type: "p",
        text: "To use a skill, ask the Bot for it by name. Typing @ lets you mention Bots, groups, routines and apps in chat.",
      },
      {
        type: "p",
        text: "On a team, you can also ask a Bot to save a skill just for itself. If you later share that Bot, the skill goes with it. A Team Bot keeps its own set of skills, which its owner and Managers change from the Skills tab in its details, and team skills apply to everyone who uses it.",
      },
      {
        type: "h2",
        text: "Publishing a skill to your team",
        href: "https://docs.grok.com/grok-bot/skills-routines-and-automations#share-a-skill-with-your-team",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "If you belong to a team, you can publish a private skill so teammates can use it. On desktop, open Connect apps, select the connected count, open the skill and choose Publish. If you are on more than one team, pick one under Publish to.",
      },
      {
        type: "ul",
        items: [
          "A skill needs a description before you can publish it, because teammates and their Bots use it to decide when the skill applies.",
          "After publishing, the button reads Published. Its menu offers Sync (push later edits), Copy link, and Unpublish.",
          "Publishing can be refused if you haven’t joined a team, or if an admin has turned off publishing for members.",
          "Skills that came with the app or with a Bot’s template can’t be published.",
        ],
      },
      {
        type: "h2",
        text: "How to write a skill that holds up",
      },
      {
        type: "p",
        text: "The docs’ best practices for automation apply directly to skills: automate preparation before execution, have the Bot draft or recommend first, include a no-data and stale-data policy, and tell it where to report partial completion. Our own advice adds a few habits.",
      },
      {
        type: "ul",
        items: [
          "Write the description as a trigger: “Use when…”. That sentence decides when the skill runs.",
          "Name the source of truth for every input, and what to do if it is missing or out of date.",
          "Fix the output format with a short example, so the third run looks like the first.",
          "List the approval points by verb: send, publish, delete, purchase, change production.",
          "Keep one skill per job. If a skill needs “and then also,” split it.",
          "Re-test after a website, app or source format changes, as the docs recommend.",
        ],
      },
      {
        type: "p",
        text: "SpaceXSI’s guide to building Team Bots adds a useful trick: keep behavior and style in skills too. Its author describes an onboarding skill, a help skill built from common questions, and a routine that proposes updates to that help skill each day.",
      },
      {
        type: "h2",
        text: "From skill to routine",
      },
      {
        type: "p",
        text: "Once a skill gives the same good result on a few real inputs, it is ready to be scheduled. Ask the Bot that should own the job to run the skill on a schedule or an event, and test it before you rely on it. Our guide to routines covers triggers, filters, failures and approvals in detail.",
      },
      {
        type: "h2",
        text: "Where to go next",
      },
      {
        type: "ul",
        items: [
          "/skills: browse example skills and recipes you can adapt.",
          "/routines: put a tested skill on a schedule or an event.",
          "/bots: read the playbooks inside official Marketplace Bots before you write your own.",
          "/team-bots: how shared skills and team memory work.",
          "/trust-and-cost: what to keep behind approval as you automate.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. Routines
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-routines-scheduled-event-triggered",
    title: "Grok Bot Routines: Scheduled and Event-Triggered Work",
    seoTitle: "Grok Bot Routines: Schedules, Event Triggers and Limits",
    description:
      "How Grok Bot routines run on a schedule or an event: every trigger type, how to narrow it, what happens when a run fails, approvals, limits and usage.",
    ogTitle: "Scheduled and Event-Triggered Routines",
    ogDescription: "Schedules, Slack, GitHub, email, webhooks and watched apps, with the limits that apply.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Routines",
    group: "workflow",
    related: [
      { href: "/routines", label: "Routines" },
      { href: "/skills", label: "Skills" },
      { href: "/trust-and-cost", label: "Trust & cost" },
      { href: "/troubleshooting", label: "Troubleshooting" },
    ],
    blocks: [
      {
        type: "p",
        text: "A routine is what turns a Bot from something you message into something that shows up with work done. SpaceXSI’s docs define it as an instruction that tells one Bot when to run a workflow: on a schedule, or as soon as something happens in an app you use.",
      },
      {
        type: "p",
        text: "This post covers both kinds, every trigger the docs list, how to keep them narrow, what happens when a run fails, and where approvals fit. Routines run in the cloud, so they keep going while your laptop is closed.",
      },
      {
        type: "h2",
        text: "Before you create one: start with a skill",
        href: "https://docs.grok.com/grok-bot/skills-routines-and-automations",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "The docs’ order is: do the task once, make it reliable, save the method as a skill, then automate it. A routine that points at a tested skill is far easier to trust than one that carries the whole method in its instruction.",
      },
      {
        type: "h2",
        text: "Scheduled routines",
        href: "https://docs.grok.com/grok-bot/skills-routines-and-automations#create-a-routine",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Ask the Bot that should own the job. The docs’ example is a good model because it names the schedule, the skill, the output, the boundary and the failure rule in one message:",
      },
      {
        type: "quote",
        text: "Every weekday at 8:00 AM, run the Daily customer-risk skill against the current account list. Post a linked watch list in this conversation. Do not contact customers. If the source data is unavailable, report the failure instead of using old data.",
      },
      {
        type: "p",
        text: "Schedules use the time zone set under Settings → Bot → Timezone. Auto-detect follows the computer you are on; pick a fixed zone when the routine should follow an office elsewhere. After creating it, open the routine and check When to run, which shows the saved schedule in words.",
      },
      {
        type: "p",
        text: "One detail catches people: a new routine waits for its next scheduled time. Set up “every day at 8:00 AM” at 8:05 and the first run is tomorrow. Use Test to try it now.",
      },
      {
        type: "h2",
        text: "Event-triggered routines",
        href: "https://docs.grok.com/grok-bot/routine-triggers",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "You don’t pick a trigger from a list. You tell the Bot what should start the routine, and it chooses. These are the triggers the docs list today:",
      },
      {
        type: "table",
        headers: ["Trigger", "Starts a run when", "Can be narrowed by"],
        rows: [
          ["Schedule", "The time you set comes", "Nothing"],
          ["Slack", "The Bot is mentioned, a phrase is posted, someone reacts with an emoji, or any message is posted", "Channel, sender, text, emoji"],
          ["GitHub", "PR opened, updated, merged or closed; review events; comments; issue assigned; CI passes or fails", "Repository, one PR, or selected users"],
          ["Microsoft Teams", "A message is posted", "Team, channel, text"],
          ["Linear", "An issue is created or changes status, or a cycle ends", "Team, project, title, status, cycle, assignee"],
          ["Sentry", "An issue is created, resolved, assigned, archived, unresolved or changed", "Project, title, status"],
          ["PagerDuty", "An incident is triggered, acknowledged, resolved, escalated or changed", "Service, title, status"],
          ["Bot email", "Mail arrives at the Bot’s address from senders you allow", "Sender, subject, replies, authentication, attachments"],
          ["Gmail", "New mail reaches a Gmail account you connected", "Sender, subject, account"],
          ["Webhook", "Another service POSTs to the routine’s URL", "Request body and headers"],
          ["Watch an app", "A periodic check finds the change you asked about", "The fields of each item"],
        ],
      },
      {
        type: "p",
        text: "A Bot can also catch events a field can’t describe. Ask for “a customer complaint,” and the Bot writes a description of which events count and checks each event against it first. Schedules and GitHub triggers can’t be narrowed this way.",
      },
      {
        type: "h2",
        text: "Filters: keep every trigger narrow",
        href: "https://docs.grok.com/grok-bot/routine-triggers#before-you-add-a-trigger",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Narrow a trigger in plain words, such as “only Linear issues in the Payments team” or “only email whose subject includes invoice.” Events that don’t match don’t start a run. The docs’ advice is to name one channel, repository, project or sender, and say which events matter.",
      },
      {
        type: "ul",
        items: [
          "Triggers start runs only for new activity, not anything from before they existed.",
          "A routine runs whenever any of its triggers fires. A Gmail trigger or a watched app must be the routine’s only trigger.",
          "Slack, GitHub, Teams, Linear, Sentry and PagerDuty triggers use app connections on your account that are separate from the apps a Bot reads and posts with. Gmail triggers and watched apps use the Bot’s apps.",
          "For Slack, the app behind the trigger (or the Bot’s own Slack app, if it has one) must be invited to the channel, or the trigger never runs. Slack triggers can’t hear direct messages.",
          "A GitHub trigger on updates or comments needs one pull request or selected users; a CI trigger needs one pull request or one branch.",
        ],
      },
      {
        type: "h2",
        text: "Email, webhooks and watched pages",
        href: "https://docs.grok.com/grok-bot/routine-triggers#webhooks",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Bot email. A routine can run when mail reaches your Bot’s own address from senders you list, including whole domains like *@example.com. By default it skips senders that fail standard email authentication. Use this for mail sent to the Bot on purpose, and a Gmail trigger for mail in your own inbox.",
      },
      {
        type: "p",
        text: "Webhooks. The routine’s Webhook section shows the URL, the key and the full Authorization: Bearer <key> header. A 200 response means the routine accepted the request, not that the run finished; the result appears in the Bot’s chat. Any other response means no run started.",
      },
      {
        type: "p",
        text: "Watch an app or web page. For an app with no trigger, the Bot checks on an interval: every 10 minutes unless you ask otherwise, and a web page no more often than every 15 minutes. You can watch up to 5 web pages across all your routines. Before saving, the Bot runs one check, and whatever is there then counts as already seen. This only works in your own chat with a personal Bot.",
      },
      {
        type: "h2",
        text: "Three example routines",
      },
      {
        type: "p",
        text: "These are our own examples, written in the style the docs recommend. Adapt the names and sources to your setup.",
      },
      {
        type: "ul",
        items: [
          "Schedule: “Every Monday at 7:30 AM, run the Weekly pipeline review skill on deals closing this quarter. Post the summary here. Draft CRM updates but don’t save them. If the CRM export is older than a day, say so and stop.”",
          "GitHub: “When CI fails on the main branch of the payments repo, read the failing job’s log, find the likely commit, and post a short diagnosis here. Don’t push, revert or comment on GitHub.”",
          "Bot email: “When an invoice arrives from *@vendor.example, check it against the purchase order sheet and post any mismatch here. Never pay or reply.”",
        ],
      },
      {
        type: "h2",
        text: "Test before you enable",
        href: "https://docs.grok.com/grok-bot/skills-routines-and-automations#test-before-enabling",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "If the routine shows Test, open it on desktop and choose it. The button reads Running… until the run finishes, and the result appears in the Bot’s chat. Some routines don’t offer Test; for those, ask the Bot to do the same work once in chat with a safe input.",
      },
      {
        type: "p",
        text: "A test run performs real work. It can navigate websites, change files and call connected tools, so use safe inputs. Then check that the routine picked current inputs, matched the output format, left an audit trail, stopped at the intended approval point, and made failures explicit.",
      },
      {
        type: "h2",
        text: "What happens when a run fails",
        href: "https://docs.grok.com/grok-bot/routine-triggers#limits",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "On the phone, a routine’s Run history shows each recent run as Running, Succeeded or Failed, with the reason for a failure. Each routine keeps 20 run records.",
      },
      {
        type: "ul",
        items: [
          "A run past an hourly limit fails with “Automation run rate limit exceeded” and isn’t retried. Rerun it yourself or resend the webhook call.",
          "When Grok Bot as a whole is busy, a scheduled run waits and tries again, so it may start a little late.",
          "If a routine hasn’t run, check it isn’t Paused, that When to run shows the right schedule and time zone, and that a trigger’s event is new and matches the filter.",
        ],
      },
      {
        type: "p",
        text: "Failures inside the work, like a missing source, are up to your instruction. That is why the docs recommend a no-data and stale-data policy and a place to report partial completion.",
      },
      {
        type: "h2",
        text: "Approvals in unattended work",
        href: "https://docs.grok.com/grok-bot/approvals-security-and-privacy",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Routines run while you are away, so approvals behave differently. An approval card raised by a routine or other background work expires after 30 minutes; one raised from a chat message waits. Email a Bot sends from its own address because of a routine waits as a draft until you press Send.",
      },
      {
        type: "p",
        text: "The docs recommend requiring approval for sending, purchasing, deleting, publishing or changing production systems. Our advice: have most routines report or draft, and keep the actions for when you are there to approve them.",
      },
      {
        type: "h2",
        text: "Limits and usage",
        href: "https://docs.grok.com/grok-bot/routine-triggers#limits",
        badge: "OFFICIAL",
      },
      {
        type: "table",
        headers: ["Limit", "Value"],
        rows: [
          ["Routines per Bot", "50"],
          ["Time between scheduled runs", "At least 5 minutes"],
          ["Triggers per routine", "8"],
          ["Apps or web pages one routine watches", "3"],
          ["Runs per hour, all your routines", "300"],
          ["Runs per hour, one routine", "200"],
          ["Senders on an email trigger", "50"],
        ],
      },
      {
        type: "p",
        text: "Each run spends usage. The docs warn that an hourly schedule, a short interval, or a Slack trigger on a busy channel can use a week of usage in a day. A routine that never runs spends nothing, but Test does. If your weekly limit is going faster than expected, pause what you don’t need and narrow triggers before raising a limit.",
      },
      {
        type: "h2",
        text: "When your primary Bot changes a routine",
        href: "https://docs.grok.com/grok-bot/initiative",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Your primary Bot never sets up a routine on its own; it suggests one with a Suggested routine card. It can, however, move one of its own scheduled routines onto an event trigger when that routine only reports what it finds. It tells you in chat which routine moved. If you change it back, it shouldn’t move that routine again.",
      },
      {
        type: "h2",
        text: "Where to go next",
      },
      {
        type: "ul",
        items: [
          "/routines: example routines by trigger type.",
          "/skills: write the skill a routine will run.",
          "/trust-and-cost: how usage and approvals work for unattended runs.",
          "/troubleshooting: when a routine doesn’t run or fails.",
          "/pricing: weekly usage on the plans that include Grok Bot.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. Plugins
  // ---------------------------------------------------------------------------
  {
    slug: "build-your-first-grok-bot-plugin",
    title: "How to Build Your First Grok Bot Plugin",
    seoTitle: "How to Build Your First Grok Bot Plugin (Skills + MCP)",
    description:
      "A plain-English walkthrough of plugin structure, manifests, skills, MCP servers and hooks, which parts are Grok Build format, and how plugins reach Grok Bot.",
    ogTitle: "How to Build Your First Grok Bot Plugin",
    ogDescription: "Skills plus an MCP server, packaged once. What the format is, and what to check before you share.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Plugins",
    group: "workflow",
    related: [
      { href: "/plugins", label: "Plugins" },
      { href: "/developers", label: "Developers" },
      { href: "/skills", label: "Skills" },
      { href: "/bots/tinkabot", label: "tinkabot" },
    ],
    blocks: [
      {
        type: "p",
        text: "Sooner or later a Bot needs to reach a tool that isn’t in the catalog: an internal API, a niche SaaS app, your own database. The usual answer is a plugin: an MCP server that gives the Bot tools, plus skills that tell it how to use them well.",
      },
      {
        type: "p",
        text: "One thing to settle first. Most of the detailed plugin documentation lives in the Grok Build (formerly Cursor) docs, because plugins are a Grok Build format. Grok Bot uses plugins through Connect apps. This post marks which is which as it goes.",
      },
      {
        type: "h2",
        text: "What a plugin is",
        href: "https://github.com/xai-org/plugin-marketplace",
        badge: "GITHUB",
      },
      {
        type: "p",
        text: "The README of SpaceXSI’s official plugin marketplace repository describes a plugin as a directory bundling any combination of these components:",
      },
      {
        type: "table",
        headers: ["Component", "Location", "Purpose"],
        rows: [
          ["Skills", "skills/", "SKILL.md capabilities"],
          ["Commands", "commands/", "Slash commands"],
          ["Agents", "agents/", "Subagent definitions"],
          ["Hooks", "hooks/hooks.json", "Lifecycle hooks"],
          ["MCP servers", ".mcp.json", "MCP server configs"],
          ["LSP servers", ".lsp.json", "Language server configs"],
        ],
      },
      {
        type: "p",
        text: "An optional plugin.json manifest adds metadata or overrides component paths. For a Bot, the parts that matter most are the first and fifth: skills and an MCP server. Commands, agents, hooks and LSP servers are coding-tool features.",
      },
      {
        type: "h2",
        text: "Two formats: Agent Plugins and Grok Build Plugins",
        href: "https://docs.grok.com/build/agents-window/reference/plugins",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "The Grok Build docs describe two plugin formats, identified by where the manifest sits.",
      },
      {
        type: "table",
        headers: ["Format", "Manifest", "Components"],
        rows: [
          ["Agent Plugins (open standard)", "plugin.json at the plugin root", "Skills, MCP servers"],
          ["Grok Build Plugins", ".cursor-plugin/plugin.json", "Skills, MCP servers, rules, agents, commands, hooks, variables"],
        ],
      },
      {
        type: "p",
        text: "The docs’ advice: choose Agent Plugins to package portable skills and MCP servers, and Grok Build Plugins when you also need rules, agents, commands, hooks or variables. The tinkabot listing in the Bot Marketplace states the same preference: prefer an Agent Plugin unless rules, hooks or agents are required.",
      },
      {
        type: "h2",
        text: "Step 1: lay out the folder",
        href: "https://docs.grok.com/build/agents-window/plugins#creating-plugins",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "A minimal Agent Plugin, as shown in the docs, has three parts: a root plugin.json, a skills/ folder with one folder per skill, and an mcp.json. The Agent Plugin manifest includes the standard’s $schema identifier, plus name, description, version and author.",
      },
      {
        type: "p",
        text: "A Grok Build Plugin manifest only requires a name: lowercase kebab-case, starting and ending with a letter or number. Components are discovered from their default folders unless you set custom paths. Optional fields include description, version, author, homepage, repository, license, keywords and logo.",
      },
      {
        type: "h2",
        text: "Step 2: write the skills",
        href: "https://docs.grok.com/build/agents-window/reference/plugins#skills-format",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Each skill lives in its own folder under skills/ as a SKILL.md file with YAML frontmatter. The two fields the reference lists are name (lowercase, kebab-case) and description, which says what the skill does and when to use it. The body is plain markdown: when to use it, then instructions.",
      },
      {
        type: "p",
        text: "Write these the way you would write any Grok Bot skill: inputs, sequence, validation, output, and what needs approval. The Grok Bot MCP reference notes that MCP prompts aren’t exposed in Grok Bot and suggests packaging reusable instructions as plugin skills instead, so this is where your guidance belongs.",
      },
      {
        type: "h2",
        text: "Step 3: add the MCP server",
        href: "https://docs.grok.com/build/agents-window/reference/plugins#mcp-servers",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Both formats put mcp.json at the plugin root, with servers under mcpServers. A server either runs a local command (stdio) or points at a remote URL.",
      },
      {
        type: "ul",
        items: [
          "Agent Plugins declare each server’s transport using the standard’s schema. Grok Build expands ${CURSOR_PLUGIN_ROOT} to the install path, but not the standard’s ${PLUGIN_ROOT} or ${PLUGIN_DATA}.",
          "Grok Build Plugins can infer the transport from command or url, and can use plugin variables such as ${POSTGRES_URL}.",
          "Variables declare names only. The plugin never stores secret values; users set them in the dashboard under Plugins → Configure.",
          "Plugin MCP servers appear with a plugin- prefix in approval prompts, so people can see where a tool came from.",
        ],
      },
      {
        type: "p",
        text: "The best-practices guide for Team Bots adds design advice for the server itself: build guardrails into the MCP, such as per-user limits, allowed domains and approval flows for risky actions, so a tool simply can’t do the wrong thing. Return helpful errors and useful state, and log every action.",
      },
      {
        type: "h2",
        text: "Step 4 (optional): hooks",
        href: "https://docs.grok.com/build/agents-window/hooks",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Hooks are a Grok Build Plugin feature. They are scripts defined in hooks/hooks.json that run on agent events such as sessionStart, beforeShellExecution, beforeMCPExecution, afterFileEdit or stop. They are useful in Grok Build for formatting, auditing or blocking commands.",
      },
      {
        type: "p",
        text: "We found no Grok Bot documentation saying plugin hooks run inside a Bot. Grok Bot has its own, separate inference hooks, a beta feature for Enterprise teams. If you are building for a Bot, leave hooks out of your first plugin.",
      },
      {
        type: "h2",
        text: "Step 5: test it locally",
        href: "https://docs.grok.com/build/agents-window/plugins#test-plugins-locally",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "In Grok Build’s Agents Window, either format can be developed from ~/.cursor/plugins/local. Check that the manifest validates, the skills load, and each MCP tool returns what you expect on a harmless input.",
      },
      {
        type: "p",
        text: "For a Bot, you can test the server on its own first. Add a custom connector at the bottom of Connect apps takes a remote HTTPS URL, or a command and arguments that run on the Bot’s computer. Our guide to custom MCP servers covers that path.",
      },
      {
        type: "h2",
        text: "Step 6: list it in a marketplace",
        href: "https://github.com/xai-org/plugin-marketplace",
        badge: "GITHUB",
      },
      {
        type: "p",
        text: "The official marketplace repository is an index for Grok Build. Its catalog is one file, .grok-plugin/marketplace.json. Each entry needs a kebab-case name and a source, with optional description, category, keywords and domains that help suggest the plugin for a request.",
      },
      {
        type: "ul",
        items: [
          "Remote sources point at an upstream Git repo and must pin a full 40-character commit SHA. Grok Build re-verifies the pin after cloning.",
          "Local sources are vendored under plugins/ (first-party) or external_plugins/ (third-party).",
          "The component index is generated by a script; never hand-edit it.",
          "Changes go in as a pull request. CI runs the validator and code-owner review is required.",
        ],
      },
      {
        type: "p",
        text: "Inside a company, a team marketplace on the Teams or Enterprise plan is often the better first home. Admins can set each plugin to Default Off, Default On or Required, and restrict access to groups.",
      },
      {
        type: "h2",
        text: "How a plugin reaches Grok Bot",
        href: "https://docs.grok.com/grok-bot/deep-links",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Plugins listed in the official marketplace on grok.com show an Add to Grok Bot button. A plugin link opens it in the desktop app with Add ready, or in the phone app with Authorize. To share one you installed, open it in Connect apps on desktop and choose Share. A custom connector you added yourself has no link.",
      },
      {
        type: "p",
        text: "Remember that connected apps are account-wide in Grok Bot: once you add a plugin, every Bot you run can use it. Your team’s connector policy also applies, and a blocked plugin shows Disabled by team admin.",
      },
      {
        type: "h2",
        text: "Read the third-party warning",
        href: "https://github.com/xai-org/plugin-marketplace",
        badge: "GITHUB",
      },
      {
        type: "p",
        text: "The official README is blunt. Third-party plugins are developed by their own authors, not xAI. xAI does not author, control, endorse or verify them, makes no guarantees about their security or data practices, and notes that plugins may execute code and access data on your system. You install them at your own risk, under each plugin’s own license.",
      },
      {
        type: "p",
        text: "Treat your own plugin the same way when you hand it to others. Write a README, document every variable, keep tools read-only where you can, and make the risky ones ask first.",
      },
      {
        type: "h2",
        text: "The shortcut: let a Bot build it",
        href: "https://grok.com/marketplace/bots/tinkabot",
        badge: "MARKETPLACE",
      },
      {
        type: "p",
        text: "If you have an API but no MCP server, SpaceXSI’s docs point to tinkabot, a Marketplace Bot that wraps an API in a plugin with an MCP server and skills, tests it, and publishes only when you say so. It is a sensible way to get a first version you then review line by line.",
      },
      {
        type: "h2",
        text: "Where to go next",
      },
      {
        type: "ul",
        items: [
          "/plugins: browse plugins and connectors already in the catalog.",
          "/developers: MCP, plugins and deep links for builders.",
          "/skills: how to write the skills your plugin ships.",
          "/bots/tinkabot: the Bot that scaffolds plugins from an API.",
          "/security: connector policy and network controls to check before rollout.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. Custom MCP servers
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-custom-mcp-servers",
    title: "Connecting Custom MCP Servers to Grok Bot",
    seoTitle: "Connect a Custom MCP Server to Grok Bot: Setup and Security",
    description:
      "How to add a remote or command MCP server to Grok Bot, what the protocol support covers, how private networks work, and the security checks to run first.",
    ogTitle: "Connecting Custom MCP Servers to Grok Bot",
    ogDescription: "Remote HTTPS or command servers, OAuth, private networks, and the checks to run first.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "MCP",
    group: "workflow",
    related: [
      { href: "/developers", label: "Developers" },
      { href: "/security", label: "Security" },
      { href: "/plugins", label: "Plugins" },
      { href: "/troubleshooting", label: "Troubleshooting" },
    ],
    blocks: [
      {
        type: "p",
        text: "Grok Bot connects to outside services through the Model Context Protocol (MCP). The catalog under Connect apps covers many common tools. When yours isn’t there, you can connect its MCP server directly.",
      },
      {
        type: "p",
        text: "This post covers the two ways to add a server, what Grok Bot supports, how to reach servers on a private network, and the security questions worth answering before any Bot gets access.",
      },
      {
        type: "h2",
        text: "Two ways to add a server",
        href: "https://docs.grok.com/grok-bot/computer-and-apps#connect-an-app",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Ask a Bot. A Bot can add an MCP server that isn’t in the catalog, by URL or by a command that runs on its computer. Adding a server on a private network, or one that uses a private certificate authority, asks for your approval first.",
      },
      {
        type: "p",
        text: "Add it yourself. In the desktop app, choose Add a custom connector at the bottom of Connect apps, enter a Name, and pick a Type:",
      },
      {
        type: "ul",
        items: [
          "Remote HTTPS: a Server URL, with optional HTTP headers and an OAuth Client ID (a Client secret field appears once you enter one).",
          "Command: a Command and its Arguments, run on the Bot’s cloud computer.",
          "Choose Add plugin to save. If your team admin’s MCP policy blocks the server, it can’t be saved.",
        ],
      },
      {
        type: "p",
        text: "Once added, type @ in chat to attach the app to a task. A server started by a command is available to your other Bots too.",
      },
      {
        type: "h2",
        text: "What Grok Bot supports",
        href: "https://docs.grok.com/grok-bot/mcp",
        badge: "OFFICIAL",
      },
      {
        type: "table",
        headers: ["Area", "Supported", "Worth knowing"],
        rows: [
          ["Streamable HTTP", "Yes", "Default for remote servers; requests come from published static egress IPs"],
          ["HTTP + SSE (legacy)", "Yes", "Fallback for older remote servers"],
          ["stdio (command)", "Yes", "Runs on the Bot’s cloud computer; available to every Bot on your account"],
          ["OAuth 2.1 + PKCE", "Yes", "Pre-registered clients or dynamic registration; tokens stay on the connector backend"],
          ["Bearer tokens and custom headers", "Yes", "Through custom connector headers or plugin ${VAR} variables"],
          ["Tools", "Yes", "Including structuredContent, outputSchema and annotations such as readOnlyHint"],
          ["Elicitation", "Yes", "Shown as in-chat approval cards and forms"],
          ["Prompts", "Not exposed", "Package reusable instructions as plugin skills instead"],
          ["Sampling", "No", "—"],
          ["Subscriptions and MCP events", "Not yet", "Planned post-beta"],
        ],
      },
      {
        type: "p",
        text: "Remote servers can also render interactive cards in chat through MCP Apps (ui://). Cards run in a sandboxed frame. Read-only tools marked readOnlyHint: true can run from a card without a click, but write calls need a recent user click. Interactive cards require a remote HTTP server, not a command server.",
      },
      {
        type: "h2",
        text: "Where credentials live",
        href: "https://docs.grok.com/grok-bot/computer-and-apps#connect-an-app",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "With OAuth, tokens are held on the connector backend and are never exposed to the Bot’s computer; the Bot invokes tools without receiving them. An app can only do what the authorizing account can already do in that service. That makes OAuth the cleaner choice for a remote server when the service offers it.",
      },
      {
        type: "p",
        text: "For an API key or other secret, enter it in the secure secret card when the Bot asks. The field is masked, and the value isn’t written into the chat or shown to the Bot. Never paste keys into ordinary chat.",
      },
      {
        type: "h2",
        text: "Servers on a private network",
        href: "https://docs.grok.com/grok-bot/private-networks",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Bot computers run in the cloud and reach the internet through shared static egress IPs. If your server sits on a private network, the docs describe three options:",
      },
      {
        type: "table",
        headers: ["Method", "Use it when"],
        rows: [
          ["Connect Tailscale", "Your team uses Tailscale. Recommended; nothing to install on team computers"],
          ["Route traffic through a desktop", "A public site must see one member’s device IP, such as an office IP allowlist"],
          ["Install a networking client with Team Setup", "Enterprise teams using another client, such as Cloudflare Tunnel"],
        ],
      },
      {
        type: "p",
        text: "With Tailscale connected, a member’s Bots reach MCP servers on the tailnet through that member’s own Grok Bot device, with that member’s access. Each device carries the node attribute custom:grokbot, so your tailnet policy can limit what Grok Bot devices reach. Routing through a desktop does not open your private network; sites that resolve to a private address stay blocked unless allowed for your organization.",
      },
      {
        type: "p",
        text: "Team Setup Scripts is Enterprise only, and it is a pattern you run: you own installing, configuring and maintaining the client.",
      },
      {
        type: "h2",
        text: "Team policy and the network allowlist",
        href: "https://docs.grok.com/grok-bot/security#mcp-servers-and-the-network-policy",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Grok Bot inherits your team’s connector policy, set from the Team Marketplace on the dashboard’s Plugins & MCPs page. A blocked app shows Disabled by team admin. The MCP allowlist is Enterprise only.",
      },
      {
        type: "p",
        text: "One detail matters for security teams. Remote MCP servers are reached from the provider’s servers, not the Bot’s computer, so an allowlist network policy does not cover them on its own. To hold them to the same list, turn on Apply to MCP servers; it is off by default. Command servers on the computer are already covered by the network policy.",
      },
      {
        type: "h2",
        text: "Security cautions before you connect",
        href: "https://docs.grok.com/build/agents-window/mcp#security-considerations",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "The Grok Build MCP docs list four practices that apply just as well to a Bot: verify the source, review what data and APIs the server will access, use restricted API keys with minimal permissions, and audit the code for critical integrations. They also remind you that MCP servers can access external services and execute code on your behalf.",
      },
      {
        type: "p",
        text: "Grok Bot adds its own considerations. Connected apps are account-wide, so every Bot you run can use a server you add. Tool results are outside content, which the security docs say can try to steer a Bot; Grok Bot marks it as untrusted and layers defenses, but those reduce rather than eliminate the risk. Our checklist:",
      },
      {
        type: "ul",
        items: [
          "Prefer a server you or your company runs, or one from the service’s own vendor.",
          "Start with read-only tools. Add write tools once the read side behaves.",
          "Mark read-only tools with readOnlyHint so their intent is clear.",
          "Use a scoped key or a service account with the least access that works.",
          "Keep sends, deletes, payments and production changes behind approval in Auto Review rules.",
          "Turn on Developer mode and use View logs to inspect MCP calls and failure reasons while testing.",
          "Review installed connectors regularly, and remove ones nobody uses.",
        ],
      },
      {
        type: "h2",
        text: "Already using MCP in Grok Build?",
        href: "https://docs.grok.com/build/agents-window/mcp",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Grok Build configures servers in mcp.json, with project and global locations and variable interpolation such as ${env:NAME}. That file is not how Grok Bot connects: add the same server through Connect apps or ask a Bot. If you want one package for both products, wrap the server and its skills as a plugin.",
      },
      {
        type: "h2",
        text: "If it won’t connect",
        href: "https://docs.grok.com/grok-bot/troubleshooting#a-plugin-will-not-install-or-authenticate",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Added means installed, not signed in. Open Connect apps, check the status, and choose Authenticate if it shows Needs auth or Disconnected. If Grok Bot says to Finish setting up the app, add the server URL or other values its setup asks for. If an allowlist refuses the server, the message names the host an admin needs to add.",
      },
      {
        type: "h2",
        text: "Where to go next",
      },
      {
        type: "ul",
        items: [
          "/developers: MCP support, plugins and deep links in one place.",
          "/security: network policy, approvals and connector controls.",
          "/plugins: check the catalog before you build.",
          "/troubleshooting: sign-in and connector problems.",
          "/glossary: MCP, connector, plugin and other terms.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. Team Bots
  // ---------------------------------------------------------------------------
  {
    slug: "how-team-bots-work",
    title: "How Team Bots Work",
    seoTitle: "How Grok Team Bots Work: Roles, Memory, Apps and Plans",
    description:
      "How Grok Bot Team Bots work: who can do what, how shared memory is reviewed, whose apps and usage they use, Slack and Teams, and which plans include them.",
    ogTitle: "How Team Bots Work",
    ogDescription: "One shared Bot, private chats, reviewed learning, and clear rules on whose apps it uses.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Team Bots",
    group: "start",
    related: [
      { href: "/team-bots", label: "Team Bots" },
      { href: "/pricing", label: "Pricing" },
      { href: "/security", label: "Security" },
      { href: "/skills", label: "Skills" },
    ],
    blocks: [
      {
        type: "p",
        text: "A personal Bot works for one person. A Team Bot is a Grok Bot shared with your team, so everyone works from the same context, skills and tools. SpaceXSI’s docs suggest treating one like an internal tool: build a Bot that handles a real workflow, then make it available.",
      },
      {
        type: "p",
        text: "Team Bots launched on September 28, 2026 as a public beta, and the Grok Bot 1.0 announcement on November 11 described more flexible sharing, including with specific people or groups, and use in Slack or Microsoft Teams. This post explains how they work and what to decide before you share one.",
      },
      {
        type: "h2",
        text: "Who can use Team Bots",
        href: "https://docs.grok.com/grok-bot/team-bots",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Team Bots need a Team or Enterprise plan and at least one other person on your team. They run in the cloud, so a Bot that runs on your own computer stays personal.",
      },
      {
        type: "p",
        text: "Under The X Subscription, a team plan is a workspace where each member has a seat. Team seats are available on Premium, Super and Ultra, and each seat has the same usage as that tier’s individual plan. Teams that haven’t switched yet keep their current Grok Build (formerly Cursor) or Grok team setup.",
      },
      {
        type: "h2",
        text: "What a Team Bot brings together",
        href: "https://grok.com/news/team-bots",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "The launch announcement describes four ingredients:",
      },
      {
        type: "ul",
        items: [
          "Context: files, instructions and skills, from brand guides to internal documentation.",
          "Plugins: apps such as Salesforce, Notion and GitHub, connected by each person or set up for the whole team.",
          "Credentials: secure access to third-party APIs that have no plugin.",
          "Memories: what it learns, so it improves at its role over time.",
        ],
      },
      {
        type: "h2",
        text: "Roles: owner, Manager, Collaborator",
        href: "https://docs.grok.com/grok-bot/team-bots#who-can-do-what",
        badge: "OFFICIAL",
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
      {
        type: "p",
        text: "Anyone on the team can create and share a Team Bot unless an admin limits sharing to admins. A Bot can have any number of Managers. The docs recommend adding a second Manager so suggestions don’t wait on one person.",
      },
      {
        type: "h2",
        text: "Private chats, shared memory",
        href: "https://docs.grok.com/grok-bot/team-bots#what-it-learns",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Everyone works with the same Bot, with one set of apps, secrets, skills and files. Each person’s chat is private: the owner and Managers can’t read yours, and you can’t read theirs.",
      },
      {
        type: "p",
        text: "Learning is shared, which is why it has a reviewer. When a Collaborator teaches the Bot something for the team, it saves a suggestion. The owner or a Manager approves or rejects it under Review learnings → Knowledge → To review. Changes the owner or a Manager make apply right away. What the Bot learns about you personally stays in your own chats.",
      },
      {
        type: "h2",
        text: "Whose apps, computer and usage",
        href: "https://docs.grok.com/grok-bot/team-bots#whose-apps-it-uses",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "A Team Bot uses the apps and secrets its owner added. In your own chat it can also use your apps, but asks first with an Allow card. In a shared chat (Slack channels, threads, group DMs, and Grok Bot group chats) it uses its owner’s apps and asks before using yours.",
      },
      {
        type: "table",
        headers: ["", "Your own chat or a Slack DM", "A shared chat"],
        rows: [
          ["Computer", "Your Grok Bot computer", "One shared computer of the Bot’s own"],
          ["Usage", "Yours", "The person it’s answering"],
          ["Who answers approval cards", "You", "Only the person it’s answering"],
        ],
      },
      {
        type: "p",
        text: "In a shared chat, the Bot never works on your computer, so nothing on it shows up in a channel. A Slack reply to someone who hasn’t linked an account, or isn’t on your team, uses the team’s usage.",
      },
      {
        type: "h2",
        text: "The shared-account trade-off",
        href: "https://docs.grok.com/grok-bot/create-a-team-bot#share-one-account-with-the-team",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Your account only ever acts for you, with one exception: a shared connector. After a team admin turns on Allow Shared Logins (off by default), a Manager can let everyone use an app through one account. That saves setup, but anyone who talks to the Bot can then act as that account, changes included. The docs’ advice is plain: share only an account that holds nothing sensitive.",
      },
      {
        type: "h2",
        text: "Create, publish and share",
        href: "https://docs.grok.com/grok-bot/create-a-team-bot",
        badge: "OFFICIAL",
      },
      {
        type: "ul",
        items: [
          "Choose + in the sidebar, then Create a Bot, and give it a name and a one-sentence job.",
          "Follow its setup: plugins, apps, secrets, skills and files. Until you publish, it’s a Draft only you can see.",
          "Choose Publish. Teammates can then find it under Browse Team Bots.",
          "Choose Share and pick your team, Everyone in your organization, or People you invite. Make someone a Manager from their role.",
        ],
      },
      {
        type: "p",
        text: "A Team Bot’s link opens the same Bot for everyone. Sharing a Bot template is different: it gives each person their own copy.",
      },
      {
        type: "h2",
        text: "Slack and Microsoft Teams",
        href: "https://docs.grok.com/grok-bot/create-a-team-bot#add-it-to-slack",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "Share the Bot first, then the owner or a Manager connects it under Bring to your team’s Slack. Each teammate links their Slack account once per workspace. In a thread, the Bot acts for the teammate who mentioned it. Slack guests, Slack Connect channels and other workspaces can’t use a Team Bot.",
      },
      {
        type: "p",
        text: "For Microsoft Teams, a team admin turns it on first, the owner or a Manager connects the Bot, and a Microsoft Teams admin approves it. A Team Bot can also join Google Meet, Zoom and Microsoft Teams calls when your team allows meetings.",
      },
      {
        type: "h2",
        text: "How SpaceXSI uses them",
        href: "https://grok.com/news/team-bots",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "The announcement describes four internal uses. Every major sales account has a Team Bot that posts a morning briefing in the account’s Slack channel. An engineering Team Bot triages bugs, files tickets and launches cloud agents for well-defined fixes. A Marketing Bot reviews drafts against brand voice. Data Bot answers one-off questions with shared, read-only warehouse credentials.",
      },
      {
        type: "p",
        text: "The announcement also quotes a customer:",
      },
      {
        type: "quote",
        text: "We built a Team Bot in 24 hours to automate this, saving our customers over $120,000 from hundreds of policies. — Dakotah Rice, CEO, Harper",
      },
      {
        type: "h2",
        text: "Lessons from building a popular Team Bot",
        href: "https://grok.com/guides/bot/best-practices-for-building-team-bots",
        badge: "OFFICIAL",
      },
      {
        type: "p",
        text: "SpaceXSI’s best-practices guide, written by the builder of an internal account-provisioning Bot, boils down to five steps:",
      },
      {
        type: "ul",
        items: [
          "Turn your API into an MCP server, with guardrails such as per-user limits and approval flows built into the server itself.",
          "Add an onboarding skill so every first conversation goes well.",
          "Store behavior and style as skills.",
          "Dogfood by asking the Bot to simulate a new user and edge cases.",
          "Set up a support channel, with a routine that answers from a help skill and another that proposes updates to it.",
        ],
      },
      {
        type: "p",
        text: "Its closing advice is the right one: you can’t one-shot a great Team Bot. Ship something small, dogfood it, and build the feedback loop early.",
      },
      {
        type: "h2",
        text: "Before you share: a short checklist",
      },
      {
        type: "ul",
        items: [
          "Give it one job and name it for that job, as the docs recommend.",
          "Add only the apps, secrets and files everyone it’s shared with may use.",
          "Add a second Manager.",
          "Decide whether shared routines should run for Only me or Everyone with access.",
          "Avoid shared logins unless the account holds nothing sensitive.",
          "Admins: consider setting Bot sharing to Admins only if Team Bots should be reviewed first.",
        ],
      },
      {
        type: "h2",
        text: "Where to go next",
      },
      {
        type: "ul",
        items: [
          "/team-bots: our full Team Bots guide.",
          "/pricing: which plans include Grok Bot and Team Bots.",
          "/security: admin controls for sharing, logins and Slack access.",
          "/skills: build the skills a Team Bot will share.",
          "/getting-started: set up your first personal Bot before sharing one.",
        ],
      },
    ],
  },
];
