import type { Feature, FeatureGroup } from "@/lib/content/types";

/**
 * Capability reference for /features. Every product fact here is taken from
 * official Grok Bot documentation, guides or announcements (see `sources` on
 * each entry). Lines that are this guide’s advice rather than product facts
 * are phrased as advice.
 *
 * Checked against the docs on 2026-12-08.
 */

const DOCS = "https://docs.grok.com/grok-bot";
const NEWS = "https://grok.com/news";
const GUIDES = "https://grok.com/guides/bot";

export const FEATURE_GROUPS: { id: FeatureGroup; title: string; blurb: string }[] = [
  {
    id: "core",
    title: "The Bot and its computer",
    blurb:
      "What every Bot has from day one: a shared cloud computer, its own memory, ways to hand you files and pages, and the apps you reach it from.",
  },
  {
    id: "automation",
    title: "Repeatable and proactive work",
    blurb:
      "Turn a task that worked once into a skill, run it on a schedule or an event, and let your primary Bot suggest work on its own.",
  },
  {
    id: "collaboration",
    title: "Working with people",
    blurb:
      "Share Bots with your team, bring them into Slack, Microsoft Teams and calls, and reach them from X.",
  },
  {
    id: "extend",
    title: "Apps and extensions",
    blurb:
      "Connect the services your work lives in, add your own MCP servers, hand coding work to Grok Build, and open Bots from links.",
  },
  {
    id: "admin",
    title: "Security and administration",
    blurb:
      "How sign-ins and payments stay out of the chat, how approvals work, and what team and organization admins control.",
  },
];

export const FEATURES: Feature[] = [
  /* ------------------------------------------------------------------ core */
  {
    slug: "cloud-computer",
    name: "Cloud computer",
    group: "core",
    summary:
      "Every Bot on your account works on one persistent cloud computer with a browser, a command line and files, so work keeps going while your laptop is closed.",
    body: [
      "Your Bots share a single hosted computer that is assigned to your user account, not to any one Bot. It has a browser, a command line and a filesystem, and files, sign-ins and browser sessions persist between tasks. Closing the app or your laptop does not stop cloud work.",
      "Each Bot gets its own screen on that computer, so several Bots can work at once and you can watch any screen live. When a step needs a person, such as single sign-on, a passkey, a CAPTCHA or a QR code, the Bot hands you the computer. You take control, finish that one step and tell it to continue.",
      "Durable files belong in the shared /workspace folder. Conversations are stored outside the computer, so even a reset does not delete chats. Settings → Computer offers Update, Recover and Reset, and the docs advise trying the least destructive option first.",
    ],
    points: [
      "Use websites that have no connector, through the Bot’s own browser.",
      "Watch clicks, typing and navigation live from the computer preview in a conversation.",
      "Take control for a sign-in step, then choose I’m done and hand it back.",
      "Keep project files in /workspace so another Bot can pick up the work.",
      "Turn on Route traffic through this computer when a site blocks traffic from cloud computers.",
      "Let a Bot run commands on your own Mac or Windows machine only if you allow it; the default asks every time.",
    ],
    limits: [
      "The computer is shared by all your Bots: files, cookies, signed-in sessions and command-line credentials are available to every Bot on your account. Separate Bots are not a security boundary.",
      "One Bot can run only one computer-use task on its screen at a time.",
      "Recover, Reset and full computer updates remove installed apps and packages. Folders such as node_modules or a Python virtual environment are not saved.",
      "Grok Bot computers run in the United States. On-premises and bring-your-own-image deployment are not supported.",
      "Updating and recovering the computer aren’t available in the mobile app.",
    ],
    sources: [
      { label: "Use the computer and apps", href: `${DOCS}/computer-and-apps` },
      { label: "How Grok Bot works", href: `${DOCS}/how-grok-bot-works` },
      { label: "Grok Bot security", href: `${DOCS}/security` },
    ],
    related: [
      { label: "How it works", href: "/how-it-works" },
      { label: "Security", href: "/security" },
      { label: "Troubleshooting", href: "/troubleshooting" },
    ],
  },
  {
    slug: "memory",
    name: "Memory",
    group: "core",
    summary:
      "Each Bot keeps its own memory of your preferences, lasting rules and a dated log of its work, while a few facts about you are shared by all your Bots.",
    body: [
      "A Bot decides on its own what is worth keeping: how you like to work, rules you ask it to follow, facts about you and a dated log of what it has done with you. It doesn’t ask before it saves, and not every save shows up in the chat. To make sure it keeps something, ask it to remember.",
      "Memory belongs to each Bot, but a few facts about you, like your name and time zone, are shared by all your Bots. What a Bot saves in one chat it remembers in all your chats with it, and in a voice chat it can draw on earlier calls and your recent chat.",
      "There is no memory screen for a personal Bot. You ask in chat instead: “What do you remember about me?”, “That’s out of date” or “Forget that…”. You can also bring over what another AI assistant knows about you from Settings → General → Import.",
    ],
    points: [
      "Give a Bot a lasting rule once, such as “Always ask before you send an email.”",
      "Correct or remove a memory by telling the Bot in chat.",
      "Import memory from another assistant; it goes to your primary Bot.",
      "Reset a conversation without losing the Bot’s memory, files, routines or settings.",
      "On a Team Bot, the owner or a Manager approves what Collaborators teach it for the team.",
    ],
    limits: [
      "Memory is not a source of truth. The docs advise asking the Bot to check current sources for numbers that change and for consequential decisions.",
      "Logins, cards and contact info belong in Vault, not in memory.",
      "Deleting a Bot deletes its memory, including shared facts it saved for your other Bots, and can’t be undone.",
      "In a group chat your Bot can use what you told it privately. Tell it if something should stay out.",
    ],
    sources: [
      { label: "What a Bot remembers", href: `${DOCS}/bots#what-a-bot-remembers` },
      { label: "How Grok Bot works", href: `${DOCS}/how-grok-bot-works` },
    ],
    related: [
      { label: "How it works", href: "/how-it-works" },
      { label: "Team Bots", href: "/team-bots" },
      { label: "Security", href: "/security" },
    ],
  },
  {
    slug: "files",
    name: "Files & results",
    group: "core",
    summary:
      "Attach source material and get back files, images, short videos and other results as cards you can preview, save and ask the Bot to revise.",
    body: [
      "You can attach images, audio, video, PDFs, Word, Excel and PowerPoint files, CSV, JSON, YAML, source code, HTML and email files, and Jupyter notebooks, or paste links. On the phone you can share into a Bot from another app’s share sheet.",
      "With Google Drive, OneDrive, SharePoint, Gmail or Outlook connected, a Bot can move files between its computer and those accounts without pasting their contents into the chat. Google Docs, Sheets, Slides and Drawings arrive as .docx, .xlsx, .pptx and .png files.",
      "Bots create images and short video clips only when you ask. What a Bot makes is collected in its Library, grouped under Today, This week and Older, and filterable by type on desktop.",
    ],
    points: [
      "Ask for a reviewable artifact: a document with source links, a spreadsheet with defined columns, a deck with speaker notes.",
      "Ask the Bot to separate facts, assumptions, completed actions and actions waiting for approval.",
      "Create images in 1:1, 4:3, 3:4, 16:9 or 9:16.",
      "Create video clips of 1 to 15 seconds (6 by default), at 480p unless you ask for 720p, saved as MP4.",
      "Find past pages, files, media and links in the Bot’s Library, and pin the ones you use often.",
    ],
    limits: [
      "Desktop attachments: up to 20 per message; images up to 25 MB each and 200 MB per message; documents, audio and other files up to 250 MB each; video up to 1 GB each.",
      "Saving to Google Drive always creates a new file. OneDrive and SharePoint refuse a name that already exists unless you tell the Bot to overwrite it.",
      "Image creation isn’t used for charts, plots or tables, and video isn’t made for motion graphics, title cards, demos or anything that needs exact text.",
      "The Library doesn’t list things you sent or files a Cloud Agent returned.",
    ],
    sources: [{ label: "Files and results", href: `${DOCS}/files-and-results` }],
    related: [
      { label: "Pages", href: "/pages" },
      { label: "How it works", href: "/how-it-works" },
    ],
  },
  {
    slug: "pages",
    name: "Pages",
    group: "core",
    summary:
      "A page is something a Bot builds for you to read and share, such as a report, memo, dashboard, tracker or explainer, with text, tables, charts and controls.",
    body: [
      "You ask for a page in chat and say what it is for and what should be on it. The Bot posts it as a card with Open. On desktop the page fills the window and the chat stays open beside it, so you can keep asking for changes while you read. A routine can also create or update a page.",
      "Only the Bot changes a page’s content. Filters, switches and other controls change what you see, not what the page holds. When the Bot updates a page, the earlier card says Updated below.",
      "A new page is private to you. You can share it with people you invite, with your team, or with anyone who has the link; a link-shared page opens at its own address on pages.grok.bot without sign-in. Every page lives in the Bot’s Library, and shared pages are listed on the dashboard.",
    ],
    points: [
      "Compare quotes, track a launch or chart signups on a page instead of in a long chat reply.",
      "Keep a page current by asking a routine to update it.",
      "Rename a page you made by clicking its title.",
      "Find a page with Cmd/Ctrl+K or in the Bot’s Library.",
      "Change or revoke who can view a page from Share or from the dashboard.",
    ],
    limits: [
      "Pages is rolling out gradually and isn’t available on Enterprise teams yet. It needs Grok Bot 0.60.0 or later on desktop and 1.14.0 or later on the phone.",
      "Nothing you do with a page’s controls is saved; to change the page, ask the Bot.",
      "Anyone with a public link can open the page without signing in, and you can’t choose a custom address yet.",
      "Public sharing is off for Enterprise teams, and pages in a personal account can’t be team-shared.",
      "Team admins can limit page sharing to specific teammates or turn it off.",
    ],
    sources: [
      { label: "Pages", href: `${DOCS}/files-and-results#pages` },
      { label: "Page sharing (admin)", href: `${DOCS}/teams-and-enterprises#page-sharing` },
    ],
    related: [{ label: "Pages guide", href: "/pages" }],
  },
  {
    slug: "voice",
    name: "Voice",
    group: "core",
    summary:
      "Dictate messages, hold a live voice chat with a Bot, receive voice memos, and have a Bot phone a business for you.",
    body: [
      "Dictation turns your speech into text in the composer, which you edit and send like any other message. On desktop use Start voice input or Cmd/Ctrl+D; on the phone use Start dictation. Bots can also reply with a voice memo you play in the chat, with a transcript.",
      "A voice chat is a live spoken conversation with one Bot. Start it with Start voice chat, the waveform button that shows when the composer is empty. In a call with your own Bot you can change the voice, speed and language. When the call ends, a Voice chat card holds the full transcript.",
      "A Bot can also call a business for you, for example to book a table, and tell you how it went. You agree to the calling terms the first time and confirm each call. During the call you see a live transcript and can take over. Phone calls a Bot makes aren’t used to train SpaceXSI’s models.",
    ],
    points: [
      "Dictate on the go and keep the same chat going.",
      "Talk through an idea in a voice chat, then ask about the call in text afterward.",
      "On iPhone, start a voice chat from Siri, Shortcuts or the Action Button.",
      "Have a Bot call a restaurant or a store and report back with a transcript and recording.",
      "Bring a Bot into video calls (see Meetings).",
    ],
    limits: [
      "Voice chat works with one Bot at a time and not in group chats. Only one voice chat runs at a time.",
      "Phone calls are available in the US only, from the Grok Bot desktop and phone apps.",
      "On the phone app, a phone call or another app taking over the audio ends a voice chat, and it doesn’t resume on its own.",
      "Start voice chat has no keyboard shortcut.",
    ],
    sources: [
      { label: "Message and collaborate", href: `${DOCS}/chat-and-collaboration` },
      { label: "Giving Grok Bot a Voice", href: `${GUIDES}/giving-grok-bot-a-voice` },
    ],
    related: [{ label: "Getting started", href: "/getting-started" }],
  },
  {
    slug: "mobile",
    name: "Mobile",
    group: "core",
    summary:
      "The iPhone and Android apps reach the same Bots, conversations, routines, connectors and cloud computer as desktop, so you can start work, approve steps and review results away from your desk.",
    body: [
      "Grok Bot runs on iPhone with iOS 18 or later (and iPad with iPadOS 18 or later) and on Android 9 or later. Sign in with the same account you use on desktop and your Bots sync. Work continues in the cloud when the app is closed.",
      "From the phone you can message Bots, answer approval cards, open the computer to take over a sign-in, and manage routines with their run history. On iPhone, Siri and Shortcuts can list Bots, send a message, start dictation or start a voice chat.",
      "When you ask, a Bot can also use some apps on your phone: calendar, contacts, location and alarms on both platforms, plus Reminders and Apple Home on iPhone. You grant each permission on the phone.",
    ],
    points: [
      "Approve or deny a card from a notification.",
      "Share a photo, file or link into a Bot from another app.",
      "Ask a Bot to add a calendar event or set a timer on your phone.",
      "Turn off notifications per Bot from its profile.",
      "Use a usage limit reset from Settings → Usage when you hit your weekly limit.",
    ],
    limits: [
      "A Bot can use your phone’s apps only while Grok Bot is open on the phone, and only in your own chat with a Bot you own.",
      "The Bot can’t change or delete a repeating calendar event, never invites anyone, and only reads contacts.",
      "Updating and recovering the cloud computer aren’t available on mobile.",
      "Only monthly individual plans can be bought in the mobile app, and Apple or Google manages those subscriptions.",
    ],
    sources: [{ label: "Grok Bot for mobile", href: `${DOCS}/mobile` }],
    related: [
      { label: "Getting started", href: "/getting-started" },
      { label: "Trust & cost", href: "/trust-and-cost" },
    ],
  },

  /* ------------------------------------------------------------ automation */
  {
    slug: "skills",
    name: "Skills",
    group: "automation",
    summary: "A skill is a saved, reusable set of instructions for how to do a task, available across your Bots.",
    body: [
      "Get a task working once, then ask the Bot to save the method as a skill. A useful skill says when to use it, what inputs and access it needs, the sequence of work, how to check the result, what to return and what requires approval.",
      "Private skills are one library shared by all your Bots, although a Bot may need the relevant app or login to use one. Ask for a skill by name. On a team you can publish a private skill so teammates can use it, and push later edits with Sync.",
      "Where Teach a task is available, you can demonstrate a browser workflow once from the computer view and the Bot drafts a skill from the recording.",
    ],
    points: [
      "Turn a task you just finished into a skill with one message.",
      "Enable a private skill for a specific Bot from Connect apps if it can’t find it.",
      "Publish a skill to your team; teammates’ Bots use its description to decide when it applies.",
      "Install packaged skills from Connect apps.",
      "Run a skill on a schedule by wrapping it in a routine.",
    ],
    limits: [
      "Teach a task records visible computer interaction for up to ten minutes, may be rolling out gradually, and produces a draft skill you should review and test.",
      "A skill needs a description before you can publish it. Skills that came with the app or with a Bot’s template can’t be published.",
      "A team admin can turn off skill publishing for members.",
    ],
    sources: [{ label: "Skills and routines", href: `${DOCS}/skills-routines-and-automations` }],
    related: [
      { label: "Skill recipes", href: "/skills" },
      { label: "Routines", href: "/routines" },
    ],
  },
  {
    slug: "routines",
    name: "Routines",
    group: "automation",
    summary:
      "A routine tells one Bot when to run a workflow: on a schedule, when something happens in an app, or when a watched app or page changes.",
    body: [
      "Ask the Bot that should own the job, in plain words: “every weekday at 8:00 AM…” or “when a message in #customer-escalations contains…”. The Bot creates the routine and picks the trigger. Open the routine and check When to run to see what it saved. Routines run in the cloud while your laptop is closed.",
      "Triggers include schedules, Slack, GitHub, Microsoft Teams, Linear, Sentry, PagerDuty, mail to your Bot’s own address, Gmail, webhooks, and watching an app or web page on an interval. Most can be narrowed by channel, sender, text or other fields.",
      "A new schedule waits for its next time; it doesn’t run when it is created. Use Test to run it now. A test performs real work, so use safe inputs.",
    ],
    points: [
      "Post a daily watch list or briefing in a Bot’s chat.",
      "Start work when a GitHub pull request is opened or CI fails.",
      "Run a routine when another service POSTs to its webhook URL.",
      "Watch a page for a price change or a tracker for new rows.",
      "Pause, resume, test, edit or delete routines from the Bot’s details; check Run history on the phone.",
    ],
    limits: [
      "Up to 50 routines per Bot, 8 triggers per routine, at least 5 minutes between scheduled runs, 300 runs per hour across all your routines and 200 per hour for one routine.",
      "A run past an hourly limit fails with Automation run rate limit exceeded and isn’t retried.",
      "Web pages are checked no more often than every 15 minutes, with up to 5 watched pages across all your routines. Watching works only in your own chat with a personal Bot.",
      "Slack triggers can’t hear direct messages and need the app invited to the channel. Triggers fire only for new activity.",
      "Each run spends usage. An hourly schedule or a Slack trigger on a busy channel can use a week of usage in a day.",
    ],
    sources: [
      { label: "Skills and routines", href: `${DOCS}/skills-routines-and-automations` },
      { label: "Routine triggers", href: `${DOCS}/routine-triggers` },
    ],
    related: [
      { label: "Routine recipes", href: "/routines" },
      { label: "Skills", href: "/skills" },
      { label: "Trust & cost", href: "/trust-and-cost" },
    ],
  },
  {
    slug: "initiative",
    name: "Proactive work (initiative)",
    group: "automation",
    summary:
      "Your primary Bot checks in on its own, offers to take on work it spots, flags problems with your apps, and can move its own report-only routines onto event triggers.",
    body: [
      "From time to time your primary Bot reads your connected apps, its chats, memory and routines to look for work worth offering, and stays quiet when nothing is. When it finds something, it offers first. On desktop a suggested routine appears as a card with Add and Dismiss.",
      "It never sets up a routine on its own. The one change that doesn’t wait for a yes is moving a routine onto an event trigger. The Bot moves only its own routines that are on and only report what they find, and it tells you in chat after each move.",
      "Proactive Bots arrived with Grok Bot 1.0 on November 11, 2026, alongside Team Bots in Slack and Microsoft Teams and Bots in video calls.",
    ],
    points: [
      "Get an offer to handle a task you keep doing by hand.",
      "Hear about it when an app such as Gmail signs you out.",
      "Have a scheduled check switched to fire when the event actually happens.",
      "Silence a chatty Bot by turning off its Notifications.",
    ],
    limits: [
      "Check-ins read whatever your connected apps can reach. To keep check-ins out of an app you must disconnect it, which removes it from all your Bots.",
      "Notifications control alerts, not check-ins. Turning check-ins off requires contacting support.",
      "Only your primary Bot reaches out this way, and a Team Bot can’t be your primary Bot.",
    ],
    sources: [
      { label: "When your Bot takes initiative", href: `${DOCS}/initiative` },
      { label: "Introducing Grok Bot 1.0", href: `${NEWS}/grok-bot-1-0` },
    ],
    related: [
      { label: "Routines", href: "/routines" },
      { label: "How it works", href: "/how-it-works" },
    ],
  },

  /* --------------------------------------------------------- collaboration */
  {
    slug: "team-bots",
    name: "Team Bots",
    group: "collaboration",
    summary:
      "A Team Bot is one shared Bot your whole team works with, with one set of apps, secrets, skills and files, and a private chat for each person.",
    body: [
      "Anyone on the team can create a Team Bot unless an admin limits sharing to admins. It starts as a Draft only you can see; Publish makes it findable under Browse Team Bots. You can share it with your team, your organization or people you invite.",
      "The owner can do everything, including delete it. Managers change its settings, review what it learns and share it. Collaborators chat with it and teach it. When a Collaborator teaches it something for the team, the Bot saves a suggestion that the owner or a Manager approves.",
      "In your own chat it works on your computer and uses your usage. In shared chats, such as Slack channels, threads and group DMs and group chats in Grok Bot, it works on a shared computer of its own and uses the usage of the person it is answering.",
    ],
    points: [
      "Give one Bot a team job, such as a Launch Bot or a Copy Bot.",
      "Bring it into Slack, Microsoft Teams and calls.",
      "Add a second Manager so suggestions don’t wait on one person.",
      "Choose who can use each of its routines: Only me or Everyone with access.",
      "Share one app account with the team through a shared connector, when an admin allows it.",
    ],
    limits: [
      "Team Bots need a Team or Enterprise plan and at least one other person on the team.",
      "A Team Bot can’t be your primary Bot and can’t use your personal Vault.",
      "Everything its owner adds works in every teammate’s chat. With a shared connector, anyone who talks to the Bot can act as that account, changes included.",
      "Slack guests, Slack Connect channels and other workspaces can’t use a Team Bot.",
      "Deleting a Team Bot removes it and everyone’s chats with it, and only the owner can do it.",
    ],
    sources: [
      { label: "Team Bots", href: `${DOCS}/team-bots` },
      { label: "Create and share a Team Bot", href: `${DOCS}/create-a-team-bot` },
      { label: "Introducing Team Bots", href: `${NEWS}/team-bots` },
    ],
    related: [
      { label: "Team Bots guide", href: "/team-bots" },
      { label: "Security", href: "/security" },
    ],
  },
  {
    slug: "templates",
    name: "Templates & sharing",
    group: "collaboration",
    summary:
      "A template shares a Bot as a recipe, not a clone: the recipient gets their own copy of its configuration, never your computer, logins or conversation history.",
    body: [
      "Open the Bot’s details, choose Share, then Create a copy. The Bot builds a template and posts it in the chat. Choose Publish, then Copy link. The recipient previews it on x.ai and adds a copy with the Grok Bot app. Update template pushes your later changes; Delete Template turns the link off.",
      "SpaceXSI’s templates guide describes a template as a copy of the Bot’s instructions, relevant memories, skills and plugins, with personal or internal memories left out by default.",
      "To browse templates, open Connect apps and choose Bot templates. To give a team one Bot they all talk to, rather than a copy each, share the Bot itself as a Team Bot.",
    ],
    points: [
      "Hand a colleague a working setup in one link.",
      "Start from a marketplace Bot and adapt your copy.",
      "Push improvements to people who added your template with Update template.",
      "On iPhone, Duplicate a Bot to reuse a role for a different scope.",
    ],
    limits: [
      "A new template link is public: anyone with it can see the Bot’s identity, description, skills and routines. Remove API keys, internal URLs and customer data first.",
      "Enterprise teams start with template sharing limited to the team, and admins on Teams and Enterprise control whether members can publish publicly.",
      "Deleting a Bot also deletes any template shared from it, so its link stops working.",
      "Adding a shared template accepts the third-party bot terms; shared templates are made by other users, not by Grok Bot.",
    ],
    sources: [
      { label: "Share a Bot", href: `${DOCS}/bots#share-a-bot` },
      { label: "Templates for Grok Bot", href: `${GUIDES}/templates-for-grok-bot` },
    ],
    related: [
      { label: "Templates", href: "/templates" },
      { label: "Marketplace Bots", href: "/bots" },
      { label: "Team Bots", href: "/team-bots" },
    ],
  },
  {
    slug: "meetings",
    name: "Meetings",
    group: "collaboration",
    summary:
      "A Bot can join Google Meet, Zoom and Microsoft Teams calls, take notes, answer in the meeting chat, and send a summary and action items afterward.",
    body: [
      "Paste the meeting link into your chat with the Bot and ask it to join and take notes, then approve the card. The host admits it when the meeting starts. A Bot that follows your calendar can also join scheduled meetings on its own, and a routine can send a Bot to meetings.",
      "During the call, address the Bot by name in the meeting chat and it answers there. If someone asks for something it held back, it tells you who asked and offers to send it. It won’t share your credentials in a meeting.",
      "When the call ends, the Bot sends a summary and action items in its chat. With Pages, a longer report goes on a page. You can ask for the summary or transcript of a past meeting at any time.",
    ],
    points: [
      "Send a Bot to a call you can’t attend and get the action items.",
      "Keep a Bot listening without answering with Disable interactivity.",
      "See upcoming joins, with countdowns, in the Bot’s details.",
      "Bring a Team Bot into a team call.",
    ],
    limits: [
      "Meetings are available on Team, Enterprise, Ultra and Super plans. On Enterprise, admins turn Meetings on or off for everyone’s Bots.",
      "A Bot that a routine sends takes notes but doesn’t answer in the meeting chat.",
      "Once the Bot is joining or in the call, turning interactivity back on means quitting and adding it again.",
      "A request from a conference room device counts as coming from the room, not one person.",
    ],
    sources: [
      { label: "Add a Bot to your meetings", href: `${DOCS}/meetings` },
      { label: "Meetings (admin)", href: `${DOCS}/teams-and-enterprises#meetings` },
    ],
    related: [
      { label: "Team Bots", href: "/team-bots" },
      { label: "Trust & cost", href: "/trust-and-cost" },
    ],
  },
  {
    slug: "slack",
    name: "Slack",
    group: "collaboration",
    summary:
      "Work with Bots in Slack three ways: connect Slack as an app, bring a Team Bot into channels and DMs, and start routines from Slack messages.",
    body: [
      "These are separate. The Slack app connection lets a Bot read and post as the Slack user you connected, in channels that user can post in. A Team Bot has its own Slack app and handle that teammates mention or DM. A Slack trigger starts a routine when a matching message, mention or reaction appears.",
      "To bring a Team Bot in, share it first, then the owner or a Manager chooses Connect under Bring to your team’s Slack. Each teammate links their Slack account once per workspace. In a thread, the Bot acts for the teammate who mentioned it and can hand work to that person’s own Bots.",
      "A personal Bot only talks to its owner. You can message it in your own Slack DM. In a Slack thread, approval cards offer Allow once, Deny and View details, and only the person who asked can answer.",
    ],
    points: [
      "Mention a Team Bot in a channel and get the answer in the thread.",
      "Have a routine react when a message in one channel contains a phrase.",
      "Review a Slack draft card before it posts.",
      "Let Slack workspace members outside the team use org-shared Team Bots, if your admin allows it.",
    ],
    limits: [
      "Slack guests, Slack Connect channels and other workspaces can’t use a Team Bot.",
      "Slack triggers can’t hear direct messages, and never run unless the app (or the Bot’s own Slack app) is invited to the channel.",
      "Connecting a Team Bot may need a Slack workspace admin to approve the app.",
      "A personal Bot asked in a Slack channel thread can’t message other Bots, because the thread is shared.",
    ],
    sources: [
      { label: "Add a Team Bot to Slack", href: `${DOCS}/create-a-team-bot#add-it-to-slack` },
      { label: "Message and collaborate", href: `${DOCS}/chat-and-collaboration` },
      { label: "Routine triggers", href: `${DOCS}/routine-triggers` },
    ],
    related: [
      { label: "Team Bots", href: "/team-bots" },
      { label: "Routines", href: "/routines" },
    ],
  },
  {
    slug: "microsoft-teams",
    name: "Microsoft Teams",
    group: "collaboration",
    summary:
      "Bring a Team Bot into Microsoft Teams so people can mention it in channels, message it directly and add it to group chats.",
    body: [
      "A team admin first chooses Enable Microsoft Teams on the Grok Bot page of the dashboard and signs in with a Microsoft Teams or Global administrator account. Then the Bot’s owner or a Manager chooses Connect Microsoft Teams, and a Microsoft Teams admin approves the Bot in the Teams admin center.",
      "It works the way it does in Slack: it acts for the person who asked, uses their usage, and asks before risky actions. Each person links their Microsoft account once, from a Link Account card or Settings → General → Team Bots.",
      "In Teams it reads the thread it is in and the channels of teams it joined, reads files attached to posts, and sends you files through your OneDrive.",
    ],
    points: [
      "Mention the Bot in a channel and get the answer under the post.",
      "Add it to a group chat or message it directly.",
      "Push a new name or picture with Update in Teams.",
      "Bring it into a Teams call (see Meetings).",
    ],
    limits: [
      "You need a published Team Bot that you own or manage, Microsoft Teams enabled for your team, and a Microsoft account in the organization.",
      "Microsoft doesn’t notify the Teams admin about a pending approval; you send them the link. After approval, setup can take up to an hour.",
      "If you ask for a file in a channel or group chat, the Bot asks you to message it directly instead.",
      "If your organization doesn’t allow custom apps, a Teams admin has to allow them or upload the app package.",
    ],
    sources: [
      { label: "Use Grok Bot in Microsoft Teams", href: `${DOCS}/microsoft-teams` },
      { label: "Microsoft Teams (admin)", href: `${DOCS}/teams-and-enterprises#microsoft-teams` },
    ],
    related: [
      { label: "Team Bots", href: "/team-bots" },
      { label: "Troubleshooting", href: "/troubleshooting" },
    ],
  },
  {
    slug: "x",
    name: "X",
    group: "collaboration",
    summary:
      "Bots can read public X without you signing in, you can chat with your Bots in X Chat, and tagging @bot on a post hands that post to your Bot as a task.",
    body: [
      "Without connecting an account, a Bot can search posts, open a post from its link, read an account’s posts and mentions, see quotes and reposts, and check trends. This access is read-only. For your DMs, bookmarks or home timeline, add the X plugin and sign in with X.",
      "Tag @bot in a post or reply, such as “@bot summarize this thread and send the key points to my Slack.” @bot replies on X to confirm, and your main Bot does the work in the Grok Bot app. It receives your post, the post you replied to, and any quoted posts.",
      "In X Chat, in the X app and on x.com, you can talk to the same Bots you use in the Grok Bot app. It needs a plan that includes Grok Bot.",
    ],
    points: [
      "Hand a thread to your Bot from X with one reply.",
      "Ask a Bot to count recent posts on a topic or check trends.",
      "Chat with your Bots from the X app.",
      "Connect X to work with your bookmarks and timeline.",
    ],
    limits: [
      "Tagging @bot isn’t available for X accounts based in Australia, the United Kingdom, the European Union, Iceland, Liechtenstein or Norway; X’s country on record decides, not your location or VPN.",
      "@bot stays quiet if the post includes a video or GIF, also tags @grok, or your weekly usage is used up. Tagged requests start automatically and use your Grok Bot usage.",
      "X Chat support is rolling out gradually, and connecting from X Chat works only for personal accounts.",
      "The X plugin needs X API credits on your X developer account.",
    ],
    sources: [
      { label: "Tag @bot on X", href: `${DOCS}/tag-on-x` },
      { label: "Chat in X Chat", href: `${DOCS}/chat-and-collaboration#chat-in-x-chat` },
      { label: "Grok Bot now works with X", href: `${NEWS}/grok-bot-and-x` },
    ],
    related: [
      { label: "Getting started", href: "/getting-started" },
      { label: "Trust & cost", href: "/trust-and-cost" },
    ],
  },

  /* ---------------------------------------------------------------- extend */
  {
    slug: "plugins",
    name: "Plugins & connectors",
    group: "extend",
    summary:
      "Connected apps give a Bot a structured, more reliable way to work in services such as Gmail, Slack, Notion and Google Drive than clicking through their websites.",
    body: [
      "Open Connect apps in the sidebar, find an app, add it and finish the provider’s sign-in. Or ask a Bot, for example “Add the Linear app,” and approve its Connect card. In chat, type @ to attach an app to a task.",
      "An app uses the account you authorize and can do only what that account can already do. OAuth tokens are held on the connector backend; the Bot calls tools without receiving them. Some apps can connect a second account, such as two Notion workspaces.",
      "If a service has no app, a Bot can connect its MCP server, and the tinkabot marketplace Bot can wrap an API in a plugin. The Email app is different: it gives your Bots their own address at mail.grokbot.com.",
    ],
    points: [
      "Connect accounting, sales, store and marketing tools such as QuickBooks, HubSpot, Shopify and Google Ads.",
      "Label a second account (“Use my work Notion”) and tell the Bot which to use.",
      "Connect 1Password or a wallet such as Shop Pay from the same place.",
      "Claim one email address for your Bots to sign up for services, collect receipts and trigger routines.",
      "Share a plugin link that opens it in Grok Bot with Add ready.",
    ],
    limits: [
      "Apps are account-wide: a connected app is available to every Bot you run.",
      "Your team’s connector policy applies; a blocked app shows Disabled by team admin. Blocking an app doesn’t block the service’s website.",
      "Gmail connects one mailbox at a time, Stripe ends connections after a fixed time, and the X plugin needs X API credits.",
      "Company Google or Microsoft 365 accounts may need an IT admin to approve the app before sign-in finishes.",
      "Known issue: Zoom authorization from the desktop app fails with error 4700, with no workaround yet.",
    ],
    sources: [
      { label: "Connect an app", href: `${DOCS}/computer-and-apps#connect-an-app` },
      { label: "Connectors for small businesses", href: `${NEWS}/grok-bot-small-business-connectors` },
    ],
    related: [
      { label: "Plugins", href: "/plugins" },
      { label: "Developers", href: "/developers" },
      { label: "Troubleshooting", href: "/troubleshooting" },
    ],
  },
  {
    slug: "mcp",
    name: "MCP",
    group: "extend",
    summary:
      "Grok Bot connects to external services through the Model Context Protocol, including custom servers you or a Bot add.",
    body: [
      "MCP is the standard way AI tools connect to a service. In the desktop app, choose Add a custom connector at the bottom of Connect apps. Remote HTTPS takes a server URL, with optional HTTP headers and an OAuth client ID; Command takes a command and arguments that run on the Bot’s computer. A Bot can also add a server for you.",
      "Supported transports are Streamable HTTP, legacy HTTP + SSE and stdio. Supported authentication includes OAuth 2.1 with PKCE and refresh tokens, Client ID Metadata Documents, and static bearer tokens or custom headers. Remote servers can draw interactive cards in chat with MCP Apps (ui://).",
      "Turn on Developer mode in desktop settings to inspect MCP calls, skill loads, failure reasons and redacted connector logs under View logs.",
    ],
    points: [
      "Connect an internal tool that isn’t in the catalog.",
      "Use tool annotations such as readOnlyHint and structured output.",
      "Render an interactive card in chat from a remote server.",
      "Trace tool calls with the conversation and tool-call IDs sent in _meta.",
    ],
    limits: [
      "MCP prompts aren’t exposed (package them as plugin skills), sampling isn’t supported, and resource subscriptions aren’t supported yet.",
      "A server started by a command runs on the shared computer and is available to every Bot on your account. Interactive MCP App cards need a remote HTTP server.",
      "MCP App cards display inline only; fullscreen and picture-in-picture aren’t supported.",
      "Adding a server on a private network or with a private certificate authority asks for your approval, and a team MCP policy can block a server.",
    ],
    sources: [
      { label: "MCP support", href: `${DOCS}/mcp` },
      { label: "Connect an app", href: `${DOCS}/computer-and-apps#connect-an-app` },
    ],
    related: [
      { label: "Developers", href: "/developers" },
      { label: "Plugins", href: "/plugins" },
    ],
  },
  {
    slug: "grok-build",
    name: "Grok Build handoff",
    group: "extend",
    summary:
      "A Bot can hand coding work to Cloud Agents in Grok Build (formerly Cursor) and attach the results to its reply.",
    body: [
      "Grok Bot is for general knowledge work; Grok Build is SpaceXSI’s coding app, renamed from Cursor on November 30, 2026. When a task needs code changes, a Bot can delegate it to a Cloud Agent, which runs on a separate computer under your existing Cloud Agent controls.",
      "When the Cloud Agent finishes, the Bot copies the images, videos and other files cited in its final report to the Bot’s computer and attaches them to its reply. On the phone, the Cloud Agent’s card shows those files once the run is Done, Error or Expired, and View PR opens a pull request the run opened.",
      "Team admins control delegation with the Cloud Agents switch on the Grok Bot page of the dashboard. It applies to the whole team and is on by default.",
    ],
    points: [
      "Have a Bot that triages bug reports pass well-defined fixes to a Cloud Agent.",
      "Review screenshots and files from the run in the Bot’s reply.",
      "Open the pull request straight from the Cloud Agent card.",
    ],
    limits: [
      "Delegated work runs under Cloud Agent network settings, not the Grok Bot network policy.",
      "Inference hooks cover Grok Bot only, not Cloud Agents.",
      "The Bot’s Library doesn’t list files a Cloud Agent returned.",
      "The docs recommend turning off Cloud Agent spawning for security-sensitive teams that don’t need delegation.",
    ],
    sources: [
      { label: "Results from Cloud Agents", href: `${DOCS}/files-and-results#results-from-cloud-agents` },
      { label: "Cloud Agents (admin)", href: `${DOCS}/teams-and-enterprises#cloud-agents` },
      { label: "Cursor is now Grok Build", href: `${NEWS}/cursor-is-now-grok-build` },
    ],
    related: [
      { label: "Developers", href: "/developers" },
      { label: "Security", href: "/security" },
    ],
  },
  {
    slug: "deep-links",
    name: "Deep links",
    group: "extend",
    summary:
      "grokbot:// links open a Bot’s chat with a message ready to send, or open a plugin so you can add it.",
    body: [
      "grokbot://app/v1/prompt?id=<bot-id>&text=<message> opens that Bot’s chat with the text in the message box. Without id, it uses your primary Bot. The Bot’s ID is the end of its link, from Share → Copy link. Encode the text, for example %20 for a space.",
      "https://x.ai/bot/plugin/<plugin-id> opens a plugin from the marketplace in Grok Bot. On a Mac or Windows computer it opens the desktop app with Add ready; on a phone with the app installed you choose Authorize. A plugin only your team can see uses grokbot://app/v1/plugin/add?id=<plugin-id> instead.",
    ],
    points: [
      "Put a “start my weekly review” link in a note or launcher.",
      "Trigger a prefilled message from a shortcut on your computer or phone.",
      "Send a teammate a link that installs a plugin.",
    ],
    limits: [
      "The app must be installed and signed in.",
      "Text is limited to 1,000 characters, is added only if the message box is empty, and isn’t sent until you send it.",
      "Without an id, the link does nothing if you haven’t set a primary Bot.",
      "A custom connector you added yourself has no link.",
    ],
    sources: [{ label: "Deep links", href: `${DOCS}/deep-links` }],
    related: [{ label: "Developers", href: "/developers" }],
  },

  /* ----------------------------------------------------------------- admin */
  {
    slug: "vault",
    name: "Vault & secure sign-in",
    group: "admin",
    summary:
      "Vault stores logins, cards and contact info so Bots can sign in and check out without seeing your passwords; Secure Forms and the secure secret card handle everything else.",
    body: [
      "Open Settings → Vault to add logins, cards and contact info, or import logins from a password manager’s CSV export. To sign in, a Bot uses Vault first, then a connected password manager such as 1Password, then asks you with a Secure Form. Logins from Vault and values from a Secure Form are filled into the page without the Bot seeing them.",
      "API keys and other secrets go through the secure secret card. The field is masked, and the value isn’t written into the chat or shown to the Bot. Saved values are write-only: you can replace them but not read them back.",
      "A card saved in Vault fills in at checkout without asking you each time. To approve every payment yourself, don’t save the card. Settings → Vault also lists payment accounts such as Link, X Money and Shop Pay.",
    ],
    points: [
      "Save a login once and let your Bots sign in to that site.",
      "Add Hints so a Bot picks the right entry, such as “Use for work purchases.”",
      "Import logins from 1Password, Chrome or Edge, Safari or Apple Passwords, Firefox, Bitwarden or LastPass.",
      "Approve a batch of up to 500 card payments with one order card.",
      "Give a Team Bot its own logins and secrets that only Managers can change.",
    ],
    limits: [
      "Vault covers your whole account. You can’t limit an item to one Bot, and Team Bots can’t use your personal Vault.",
      "In chats in the Grok Bot app, a Bot can see a saved card’s number and security code so it can type them at checkout. No setting requires approval for each use of a saved card.",
      "Vault needs Grok Bot 0.75.2 or later. CSV imports must be under 5 MB, and saved cards can’t be edited on the phone yet.",
      "1Password offers only logins from your Personal (Private on Family) vault and doesn’t fill payment cards.",
    ],
    sources: [
      { label: "Vault and secure sign-in", href: `${DOCS}/vault` },
      { label: "Approvals, security, and privacy", href: `${DOCS}/approvals-security-and-privacy` },
    ],
    related: [
      { label: "Security", href: "/security" },
      { label: "Trust and cost", href: "/trust-and-cost" },
    ],
  },
  {
    slug: "approvals",
    name: "Approvals",
    group: "admin",
    summary:
      "Auto Review checks each action a Bot is about to take and stops for your OK when needed; your own Ask first and Allow automatically rules shape what stops.",
    body: [
      "Before a Bot runs a command, uses a connected app or acts on its computer, Auto Review checks the action. It is on by default, and most actions go ahead on their own. When one needs you, the Bot shows an approval card with the action and its inputs, and waits.",
      "Cards usually offer Allow once, Always allow and Deny. Always allow saves a rule to your Custom Rules so similar actions run on their own next time. Under Settings → General → Bot you can add a rule in plain words and choose Ask first or Allow automatically; if both kinds match, Ask first wins.",
      "Only your own messages count as instructions. Text from an email or a web page isn’t treated as your request. The docs are clear that these checks lower the risk from harmful content but don’t remove it.",
    ],
    points: [
      "Add narrow Ask first rules for sending, publishing, deleting and purchasing.",
      "Review email and Slack drafts before they go out; drafting is the default.",
      "Answer cards from the desktop app, the phone or a Slack thread.",
      "Set your local computer to Ask every time, Always allow or Never allow.",
      "Prefer Allow once over Always allow for actions that touch accounts, money or shared resources, as the docs recommend.",
    ],
    limits: [
      "Up to 20 Allow automatically rules and 20 Ask first rules, each up to 1,000 characters. With 20 Allow rules already, Always allow replaces your oldest one.",
      "Cards raised by routines or other background work expire after 30 minutes; cards in a chat you started wait for you.",
      "In group chats only the person the Bot is answering can approve, and group cards don’t offer Always allow.",
      "An approval controls the proposed action; it doesn’t reverse work already done. With Auto Review off, Bots run actions without checking first.",
    ],
    sources: [
      { label: "Approvals, security, and privacy", href: `${DOCS}/approvals-security-and-privacy` },
      { label: "How Grok Bot works", href: `${DOCS}/how-grok-bot-works` },
    ],
    related: [
      { label: "Security", href: "/security" },
      { label: "Trust and cost", href: "/trust-and-cost" },
    ],
  },
  {
    slug: "administration",
    name: "Administration",
    group: "admin",
    summary:
      "Team and organization admins manage Grok Bot from the Grok Bot page of the dashboard: access, sharing, Bot capabilities, rules, network, computers, logging and retention.",
    body: [
      "On a Teams plan, Grok Bot is on by default for every member and has no off switch. On Enterprise, an admin turns it on and can limit access to specific groups with Manage Group Access. Turning it off blocks members without deleting their computers.",
      "Admins decide who can share Bots and templates, whether Managers can share logins, whether Bots can join meetings, claim email addresses or delegate to Cloud Agents, and how far Bots may act on members’ own machines. Team Rules and team Auto-review rules apply to every member’s Bots.",
      "Enterprise teams also get Network Controls, Team Setup Scripts and Team Secrets for the hosted computers, Action Recording and audit logs, data retention periods, bulk computer management, inference hooks and per-group settings. Many controls are available through the Admin API.",
    ],
    points: [
      "Set Execution on Local Computer to Never allow unless Bots need member machines.",
      "Auto-add a Team Bot to the sidebars of chosen groups.",
      "Restrict where hosted computers can connect with an allowlist.",
      "Stream recorded Bot actions to your own collector with OpenTelemetry Export.",
      "Delete inactive Bots, computers or old messages automatically after a period you choose.",
    ],
    limits: [
      "Many controls are Enterprise only, including the enable switch, Network Controls, Team Setup Scripts, Team Secrets, Action Recording, Enforce Auto-review with team rules, Inference Hooks, audit logs, OpenTelemetry Export, the MCP allowlist and SCIM.",
      "A separate Grok Bot spend cap isn’t available; account-level controls apply.",
      "Privacy Mode (Legacy) blocks Grok Bot entirely, and the team’s model allowlist doesn’t govern Grok Bot.",
      "Bulk deletes can’t be undone: up to 1,000 members per Delete VMs and Data and 100 per Delete All Grok Bot Data, one operation per team at a time.",
      "Automatic deletion of inactive computers gives members no warning.",
    ],
    sources: [
      { label: "Grok Bot for teams and enterprises", href: `${DOCS}/teams-and-enterprises` },
      { label: "Grok Bot security", href: `${DOCS}/security` },
      { label: "Manage Grok Bot computers", href: `${DOCS}/computers` },
    ],
    related: [
      { label: "Security", href: "/security" },
      { label: "Team Bots", href: "/team-bots" },
      { label: "Trust & cost", href: "/trust-and-cost" },
    ],
  },
];

