import type { BlogPost } from "./blog";

const DATE = "2026-12-08";

const DOCS = "https://docs.grok.com/grok-bot";
const CHANGELOG = "https://grok.com/product/bot/changelog";

/** December 2026 batch C: Pages, Slack and Teams, founders, small businesses, video editing. */
export const BLOG_DEC_C: BlogPost[] = [
  // ---------------------------------------------------------------------------
  // 1. Pages
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-pages-interactive-dashboards",
    title: "Grok Bot Pages: Reports, Trackers and Interactive Dashboards",
    seoTitle: "Grok Bot Pages: Interactive Dashboards, Live Data and Buttons",
    description:
      "How Grok Bot Pages work: asking for one, editing with comments, live data from connected apps, routine buttons, sharing, and what changed in 1.7.0.",
    ogTitle: "Grok Bot Pages, explained",
    ogDescription: "Reports, trackers and dashboards a Bot builds, keeps current, and shares.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Pages",
    group: "workflow",
    related: [
      { href: "/pages", label: "Pages" },
      { href: "/routines", label: "Routines" },
      { href: "/team-bots", label: "Team Bots" },
      { href: "/security", label: "Security" },
    ],
    blocks: [
      {
        type: "p",
        text: "Most Bot output used to arrive as a message, a file or a draft. Pages add a fourth shape: something the Bot builds for you to read and come back to, such as a report, a tracker or a dashboard.",
      },
      {
        type: "p",
        text: "Pages arrived in October, were called out in the Grok Bot 1.0 announcement, and changed a lot in desktop release 1.7.0 on December 3, 2026. This post covers what a Page is, how to ask for one, what the latest release added, and how to share one without leaking anything.",
      },
      { type: "h2", text: "What a Page is", href: `${DOCS}/files-and-results`, badge: "OFFICIAL" },
      {
        type: "p",
        text: "The documentation describes a page as “something a Bot builds for you to read, such as a report, a memo, a dashboard, a tracker, or an explainer.” It can hold text, tables, charts, and controls like filters and switches.",
      },
      {
        type: "p",
        text: "A Page lives in the Bot’s Library, so you can return to it and share it. That is the practical difference from a chat reply: the Page is one object that gets updated in place, not a new message each time.",
      },
      {
        type: "p",
        text: "It is also the right tool for charts. The docs say image creation “isn’t used for charts, plots, or tables; for those, ask for a page.”",
      },
      {
        type: "p",
        text: "If you don’t see Pages, the docs say to update Grok Bot to version 0.60.0 or later on your computer and 1.14.0 or later on your phone.",
      },
      { type: "h2", text: "How to ask for one" },
      {
        type: "p",
        text: "There is no separate editor. You ask the Bot in chat, say what the page is for, and say what should be on it. The official examples are a good template:",
      },
      {
        type: "ul",
        items: [
          "“Make a page that compares the three quotes in this thread, with a table and a short recommendation.”",
          "“Build a dashboard of signups, trials, and conversions for the last 30 days.”",
          "“Create a launch tracker that organizes open tasks, owners, and statuses.”",
        ],
      },
      {
        type: "p",
        text: "The Bot posts the result as a card with the page’s title and Open. You can also ask a Bot to create or update a page from a routine, which is how a weekly report or a morning tracker stays current without you asking each time.",
      },
      {
        type: "p",
        text: "This guide’s advice: name the audience and the decision the page supports. “A one-screen view for Monday’s pipeline review” gets a tighter result than “a sales dashboard.”",
      },
      { type: "h2", text: "Reading and changing a Page" },
      {
        type: "p",
        text: "On desktop, a Page fills the window and the chat stays open in a smaller panel beside it, labeled Message about and the page’s title. Type there and the Bot edits the same page, so everyone who can open it sees the change. When the Bot updates a page, the earlier card says Updated below.",
      },
      {
        type: "p",
        text: "One detail matters for teams: filters, switches and other controls change what you see, not what the page holds. Nothing you do on the page is saved. To change the page itself, ask the Bot. You can rename a page you made by clicking its title.",
      },
      { type: "h2", text: "What changed in 1.7.0", href: `${CHANGELOG}#v1.7.0`, badge: "OFFICIAL" },
      {
        type: "p",
        text: "The December 3 desktop release turned Pages from documents into something closer to a working surface. The release notes list:",
      },
      {
        type: "ul",
        items: [
          "Comments: click or select any part of a Page and leave a comment, and Bots edit that spot. You can comment on many parts and send them all at once.",
          "Live data: Pages can pull live data from your connected apps, so the numbers are current when you open the Page, without asking a Bot to update it first.",
          "Per-viewer data: each person who opens the same Page sees their own data from their own connected apps.",
          "Routine buttons: add buttons to a Page that run a Bot’s routines, such as following up on every overdue invoice.",
          "Action buttons: buttons can take an action in a connected app, like sending a message you’ve reviewed, after you confirm.",
          "A one-time ask: the first time a Page reads, changes, or runs something in a connected app, it asks you once for that Page.",
          "Richer visuals: Pages can use D3 and three.js for charts, maps, and 3D views, and can include photos, screenshots, generated images, and your brand colors.",
          "Enterprise: Pages are now available on Enterprise teams.",
        ],
      },
      {
        type: "p",
        text: "The same release says routines can keep a Page current by updating just the numbers and rows, leaving the layout you designed as it is, and that Bots now batch their edits and recover when an edit fails.",
      },
      { type: "h2", text: "Live data, per-viewer data and buttons in practice" },
      {
        type: "p",
        text: "Per-viewer data is the feature most worth thinking through. One Page can serve a whole team because each person sees what their own connected apps show them. That also means two people looking at “the same” Page may see different numbers. Say so on the Page if it will be discussed in a meeting.",
      },
      {
        type: "p",
        text: "Buttons are where a Page stops being read-only. A routine button starts a whole workflow from the Page you are already looking at. An action button takes an action in a connected app after you confirm. This guide’s advice is to keep anything that sends, pays or deletes behind that confirmation, and to label buttons with exactly what they do: “Draft reminders for overdue invoices” is clearer than “Follow up.”",
      },
      {
        type: "ul",
        items: [
          "Finance: an overdue-invoices table with a button that runs the follow-up routine.",
          "Sales: a pipeline view where each rep sees their own deals from their own connected CRM account.",
          "Launches: a tracker of tasks, owners and statuses that a routine refreshes each morning.",
          "Buying decisions: a comparison of three quotes with a short recommendation, built from a thread.",
        ],
      },
      { type: "h2", text: "Sharing a Page safely", href: `${DOCS}/files-and-results#share-a-page`, badge: "OFFICIAL" },
      {
        type: "p",
        text: "A new page is private to you until you share it. Everyone you share with can read it and use its controls; only the Bot can change it.",
      },
      {
        type: "table",
        headers: ["Option", "Who can open the page"],
        rows: [
          ["People you invite", "You and the teammates and groups you add, each with Viewer access. On a personal account this is Only you."],
          ["Your team", "Everyone on your team. Some teams also see an option for their whole organization."],
          ["Anyone with the link", "Anyone, with no sign-in needed. The page gets its own address on pages.grok.bot."],
        ],
      },
      {
        type: "p",
        text: "Public sharing is off on Enterprise teams. The docs are direct about the link option: share a page this way “only when it holds nothing private.” The address stays the same when you rename the page.",
      },
      {
        type: "p",
        text: "To audit what you have shared, open the dashboard and find Grok Bot Pages. Each row shows the Page, its Visibility and the Date, and you can change visibility, copy the link or delete it. Deleting a page removes access for anyone with the link.",
      },
      { type: "h2", text: "Finding a Page later" },
      {
        type: "p",
        text: "On desktop, press Cmd/Ctrl+K and type a page’s title. Each Bot also has a Library tab under its conversation details that lists the pages, files and apps it has made, newest first, with filters such as Pages, Media, Links, Files, Apps and Pinned. On a Team Bot, the Library separates what the Bot made for you (Private to you) from pages shared with your team and the Bot’s own files.",
      },
      { type: "h2", text: "Limits and honest caveats" },
      {
        type: "ul",
        items: [
          "Controls on a Page don’t save anything. Changes go through the Bot.",
          "Live data depends on connected apps. If an app is disconnected, expect the Page to show less, not to guess.",
          "Anyone-with-the-link pages need no sign-in. Treat that setting as publishing.",
          "A custom address for a public page isn’t available yet, according to the docs.",
        ],
      },
      { type: "h2", text: "Where to go next" },
      {
        type: "ul",
        items: [
          "/pages: our overview of Pages, with examples.",
          "/routines: how to keep a Page current on a schedule or an event.",
          "/team-bots: how Pages, Libraries and per-person data work on shared Bots.",
          "/security: approvals and what a Page may do in your apps.",
          "/whats-new: the latest releases in plain English.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. Slack and Microsoft Teams
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-slack-microsoft-teams",
    title: "Using Grok Bot with Slack and Microsoft Teams",
    seoTitle: "Grok Bot in Slack and Microsoft Teams: Setup and Limits",
    description:
      "How Grok Bot works in Slack and Microsoft Teams: connecting a Team Bot, linking accounts, whose usage it spends, handoffs, triggers, and common setup errors.",
    ogTitle: "Grok Bot in Slack and Microsoft Teams",
    ogDescription: "Setup, permissions, usage and limits for Bots where your team already talks.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Team chat",
    group: "workflow",
    related: [
      { href: "/team-bots", label: "Team Bots" },
      { href: "/routines", label: "Routines" },
      { href: "/troubleshooting", label: "Troubleshooting" },
      { href: "/trust-and-cost", label: "Trust & cost" },
    ],
    blocks: [
      {
        type: "p",
        text: "Most teams don’t want another chat window. They want the Bot in the channel where the question was asked. Grok Bot supports that in Slack and Microsoft Teams, mainly through Team Bots.",
      },
      {
        type: "p",
        text: "The details matter more than usual here, because a Bot in a shared channel raises three questions: who is it acting for, whose usage does it spend, and who approves risky actions. This post answers each one from the official documentation.",
      },
      { type: "h2", text: "Three different ways Slack shows up" },
      {
        type: "p",
        text: "“Grok Bot in Slack” can mean three separate things, and mixing them up causes most confusion:",
      },
      {
        type: "ul",
        items: [
          "Slack as a connected app. Your Bot uses Slack on your behalf. The docs say it “posts as the Slack user you connected, not as a separate bot,” and only in channels that user can post in.",
          "A Team Bot with its own Slack app and handle. Teammates mention it in channels and threads or send it a DM.",
          "Slack as a routine trigger. A mention, a phrase, a reaction or any message in a channel can start a routine.",
        ],
      },
      { type: "h2", text: "Add a Team Bot to Slack", href: `${DOCS}/create-a-team-bot#add-it-to-slack`, badge: "OFFICIAL" },
      {
        type: "p",
        text: "Team Bots need a Team or Enterprise plan and at least one other person on your team. Share the Bot first. Then, as the owner or a Manager, open the Bot’s details, find Bring to your team’s Slack, and choose Connect. If it says Awaiting admin approval, a Slack workspace admin needs to approve the app.",
      },
      {
        type: "p",
        text: "Each teammate links their Slack account once per workspace, so the Bot knows who they are. They choose Connect when the Bot asks, or Link under Settings > General > Team Bots.",
      },
      {
        type: "ul",
        items: [
          "Shared with your organization: any full member of your Slack workspace can mention it, even without a linked account or a seat. They’re told some features will be limited and must link before a DM.",
          "Shared with your team or certain people: only those people can use it.",
          "A personal Bot only talks to its owner.",
          "Slack guests, Slack Connect channels and other workspaces can’t use a Team Bot.",
        ],
      },
      {
        type: "p",
        text: "Admins control this further with Slack Workspace Access under Sharing on the Grok Bot page of the dashboard. It is on by default, and replies to people who aren’t on the team use the team’s usage.",
      },
      { type: "h2", text: "Whose computer, whose usage", href: `${DOCS}/team-bots`, badge: "OFFICIAL" },
      {
        type: "table",
        headers: ["", "Your own chat, or a Slack DM", "A shared chat (channel, thread, group DM)"],
        rows: [
          ["Computer", "Your Grok Bot computer", "One shared computer of the Bot’s own"],
          ["Usage", "Yours", "The person it’s answering"],
          ["Who answers approval cards", "You", "Only the person it’s answering"],
        ],
      },
      {
        type: "p",
        text: "In a shared chat, the Bot never works on your computer, so nothing on it shows up in a channel. It uses its owner’s apps and asks before it uses yours. A reply in Slack to someone who hasn’t linked an account, or isn’t on your team, uses your team’s usage.",
      },
      { type: "h2", text: "Handing work between Bots from Slack", href: `${DOCS}/chat-and-collaboration`, badge: "OFFICIAL" },
      {
        type: "table",
        headers: ["Bot", "Where you ask", "Can it message other Bots?", "Where the reply lands"],
        rows: [
          ["Personal Bot", "The app, or your own Slack DM", "Yes, acting for you", "The app chat, not Slack"],
          ["Personal Bot", "A Slack channel thread", "No, the thread is shared", "The Bot says it can’t do that"],
          ["Team Bot", "A Slack channel thread or DM", "Yes, to that person’s own Bots", "The same Slack thread"],
        ],
      },
      {
        type: "p",
        text: "So if you want handoffs to start from a channel, share the Bot and add it to Slack as a Team Bot.",
      },
      { type: "h2", text: "Recent Slack changes", href: `${CHANGELOG}#v1.3.0`, badge: "OFFICIAL" },
      {
        type: "p",
        text: "Release 1.3.0 on November 24 made Slack Bots behave more like considerate colleagues. Among the changes:",
      },
      {
        type: "ul",
        items: [
          "Slack replies are one short plain paragraph, without bold labels, headings or lists unless you asked for a breakdown.",
          "The Bot follows channel etiquette, such as not answering a thank-you with another message.",
          "Saying a Bot’s name in a Slack group DM wakes it, the same as an @mention.",
          "A thread reply can also be shown in the channel when you ask for it to be shared there.",
          "Whoever a Slack post was written for can ask the Bot to delete it.",
          "In a one-to-one DM the Bot can answer in the main chat instead of always opening a thread.",
          "A Bot tagged in a Slack or Microsoft Teams thread keeps hearing later messages instead of leaving after five silent replies.",
        ],
      },
      { type: "h2", text: "Add a Team Bot to Microsoft Teams", href: `${DOCS}/microsoft-teams`, badge: "OFFICIAL" },
      {
        type: "p",
        text: "The Teams setup has one more approver than Slack. You need a published Team Bot that you own or manage, Microsoft Teams turned on for your team by a team admin, and a Microsoft account in the organization that uses Teams.",
      },
      {
        type: "ul",
        items: [
          "A team admin chooses Enable next to Enable Microsoft Teams on the Grok Bot page of the team dashboard and signs in with a Microsoft Teams or Global administrator account.",
          "The owner or a Manager opens the Bot’s details, finds Bring to your team’s Microsoft Teams, and chooses Connect Microsoft Teams.",
          "A Microsoft Teams admin approves the Bot in the Teams admin center under Teams apps > Manage apps > Pending approval. Microsoft doesn’t notify them, so send them the link the dialog shows.",
          "Once approved, Teams finishes setting up the Bot on its own, which can take up to an hour.",
        ],
      },
      {
        type: "p",
        text: "In Teams, the Bot answers in channels of teams it joined, in group chats and in direct messages. It reads files attached to posts and sends you files through your OneDrive; ask for a file in a channel and it will ask you to message it directly instead. It acts for the person who asked, uses their usage, and asks before risky actions, “the same as in Slack.”",
      },
      { type: "h3", text: "Common Teams setup messages" },
      {
        type: "table",
        headers: ["What you see", "What it means"],
        rows: [
          ["Microsoft Teams isn’t enabled", "A team admin needs to choose Enable Microsoft Teams on the dashboard."],
          ["Publish this Bot to your team first", "The Bot is still a draft. Publish, then connect."],
          ["Waiting on admin approval", "Send your Teams admin the link, then choose Check again."],
          ["Microsoft Teams didn’t accept the app", "Your organization doesn’t allow custom apps. Download the app package for your Teams admin."],
          ["Finishing setup in Microsoft Teams", "Approved; Teams is still setting it up. This can take up to an hour."],
          ["A Link Account card", "Your Microsoft account isn’t linked yet. Choose it and sign in."],
        ],
      },
      { type: "h2", text: "Slack and Teams as routine triggers", href: `${DOCS}/routine-triggers`, badge: "OFFICIAL" },
      {
        type: "p",
        text: "A Slack trigger can fire when the Bot is mentioned, a word or phrase is posted, someone reacts with an emoji, or any message is posted, narrowed by channel, sender, text and emoji. A Teams trigger fires when a message is posted, narrowed by team, channel and text.",
      },
      {
        type: "p",
        text: "Two practical catches from the docs: invite the Cursor app (or the Bot itself, if it has its own Slack app) to the channel, or the trigger never runs; and Slack triggers can’t hear direct messages. Keep triggers narrow. One that fires on every message in a busy channel spends usage on messages that don’t need the Bot.",
      },
      { type: "h2", text: "This guide’s advice for team chat" },
      {
        type: "ul",
        items: [
          "Give each Team Bot one job and a name that says it, as the docs recommend: a Launch Bot, a Copy Bot, a Research Bot.",
          "Add only the apps and secrets everyone who can mention the Bot is allowed to use.",
          "Be careful with shared connectors: anyone who talks to the Bot can act as that account, changes included.",
          "Start in one channel with a clear purpose before adding the Bot everywhere.",
          "Bots can also join Google Meet, Zoom and Microsoft Teams calls on Team, Enterprise, Ultra and Super plans; see the meetings docs before inviting one.",
        ],
      },
      { type: "h2", text: "Where to go next" },
      {
        type: "ul",
        items: [
          "/team-bots: roles, shared memory and usage for shared Bots.",
          "/routines: triggers, schedules and keeping them cheap.",
          "/trust-and-cost: whose usage pays for what.",
          "/troubleshooting: when a Bot is missing or blocked.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. Founders
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-for-founders",
    title: "Grok Bot for Founders: A Starter Roster That Takes Jobs Off Your Plate",
    seoTitle: "Grok Bot for Founders: A Starter Roster of Bots",
    description:
      "A founder’s starter roster of Grok Bots for competitor watch, marketing, sales, triage, QA and writing in your voice, plus the Founder Mode sales pack.",
    ogTitle: "Grok Bot for Founders",
    ogDescription: "Which Bots to start with, what they do, and what stays with you.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Founders",
    group: "role",
    related: [
      { href: "/bots", label: "Bot Marketplace" },
      { href: "/getting-started", label: "Getting started" },
      { href: "/team-bots", label: "Team Bots" },
      { href: "/pricing", label: "Pricing" },
    ],
    blocks: [
      {
        type: "p",
        text: "Early-stage founders don’t lack ideas for what to automate. They lack time to set anything up. The official founder guides take a useful position: don’t ask a Bot to help with a task, hand it a whole job, and add the next Bot only when a job keeps coming back.",
      },
      {
        type: "p",
        text: "This post draws on two official guides: Grok Bot for Founders by Shub Gaur, and Grok Bot for Founder-Led Sales by Simon Lackowski. Time estimates below are the authors’ own back-of-envelope numbers, not measured results.",
      },
      { type: "h2", text: "Four shifts the guide asks for", href: "https://grok.com/guides/bot/grok-bot-for-founders", badge: "OFFICIAL" },
      {
        type: "ul",
        items: [
          "Stop doing, start directing. Ask for the outcome (“make sure everyone who hit this bug hears about the fix”), not the step (“draft this email”).",
          "Invest in them. Bots stick around, so correct them and feed them context the way you would a new hire.",
          "Let them work longer without being asked. Each Bot has its own computer, and routines run on a schedule, a webhook or a signal while your laptop is closed.",
          "Let them work together. Bots hand off to each other, and Team Bots give your whole team one shared Bot.",
        ],
      },
      { type: "h2", text: "A starter roster" },
      {
        type: "p",
        text: "The founders guide describes a squad where each Bot owns one job and hands off to the next. Most are in the Marketplace, so you can import one and adapt it rather than start from a blank prompt.",
      },
      {
        type: "table",
        headers: ["Bot", "Job", "Author’s weekly estimate"],
        rows: [
          ["Stalk Bot (/bots/stalk-bot)", "Watches competitors’ site, pricing, changelog, open roles and X; reports what changed", "2 hours"],
          ["Distro Bot (/bots/distro-bot)", "Runs the marketing loop; never changes spend, posts or sends without your yes", "10 hours"],
          ["Sell Bot (/bots/sell-bot)", "Outreach, call prep, follow-ups, proposals, support answers and expansion drafts", "5 hours"],
          ["Triage Bot, listed as SWE (/bots/seed-a91e4c)", "Finds and triages feedback, sends bugs to cloud agents for fixes", "5 hours"],
          ["Proto Bot (/bots/proto-bot)", "Builds prototypes as draft pull requests with screenshots and video", "About 7 hours"],
          ["QA Bot, listed as Startup QA Bot (/bots/startup-qa-bot)", "Walks the product each weekday and reports what shipped, unshipped or broke", "2.5 hours"],
          ["Yap Bot (no listing)", "Learns to write like you; every other Bot calls it for words", "5 hours"],
        ],
      },
      {
        type: "p",
        text: "The guide adds these up to “about 37 hours a week.” Treat that as the author’s assumptions, which the guide itself says you should swap for yours.",
      },
      { type: "h3", text: "Stalk Bot: know your market" },
      {
        type: "p",
        text: "Stalk Bot signs up for competitors’ public trials and newsletters under its own research email, walks their onboarding on video, and reports Monday, Wednesday and Friday. Its rules in the guide are strict: public info and its own inboxes only, never your logins, never posts, never contacts anyone, and every claim comes with a link, a date and a screenshot.",
      },
      { type: "h3", text: "Sell Bot: the one to start with" },
      {
        type: "p",
        text: "The guide says “If you only steal one Bot, make it this one.” It covers spotting prospects on X, drafting intros in your voice, prepping calls, drafting follow-ups and proposals, and drafting expansion quotes. The Marketplace listing says it “drafts everything for your review and sends only what you approve, one message at a time.”",
      },
      { type: "h3", text: "Triage, Proto and QA: close the product loop" },
      {
        type: "p",
        text: "Triage Bot hands bugs to a cloud agent in Grok Build (formerly Cursor), which comes back with a PR and a video; you still approve what merges. Proto Bot turns feature requests into clickable prototypes. QA Bot reads PRs and issues each morning and walks the real product so you know what is live before a demo.",
      },
      { type: "h3", text: "Yap Bot: writing in your voice" },
      {
        type: "p",
        text: "There is no listing for this one. The recipe: give it your messages, have it write up how you write to different audiences, correct it, let it draft replies for a week while you send each one, then turn the result into a skill every Bot uses.",
      },
      { type: "h2", text: "Founder-led sales: the Founder Mode pack", href: "https://grok.com/guides/bot/grok-bot-for-founder-led-sales", badge: "OFFICIAL" },
      {
        type: "p",
        text: "The founder-led sales guide describes a setup pack called Founder Mode: one chief of staff Bot, 8 specialist Bots, 4 sidebar folders (Pipeline, Customers, Product, Marketing), 16 paused routines and a shared data folder. Onboarding asks around 20 questions, and every routine stays paused until you confirm a schedule.",
      },
      {
        type: "p",
        text: "It maps onto the steps before a first sales hire: define your ICP, find design partners, prep first meetings, build a first playbook, run pipeline and forecasting, and feed what you learn back into the product. Outreach Bot stages a daily batch at 7am that waits for approval, and sorts prospects into KEEP, HOLD and DQ.",
      },
      {
        type: "p",
        text: "The guide’s rule is the one to copy: “Never auto-send.” The Bots research, draft and stage; nothing is sent, posted, published or merged until approved. Discovery, pricing conversations and the call where a design partner says yes stay with the founder.",
      },
      { type: "h2", text: "When you hire: move Bots onto the team" },
      {
        type: "p",
        text: "The day you add a cofounder or first hire, context starts leaking between people. The founders guide suggests turning key Bots into Team Bots: Sell Bot becomes the shared customer brain, QA Bot answers “is this live?” in #product, and Yap Bot keeps the brand voice.",
      },
      {
        type: "quote",
        text: "“This is so cool. I now have my @bot team in Slack!” (Luke Kim, Spice AI, as quoted in the official founders guide)",
      },
      {
        type: "p",
        text: "Team Bots are in beta for Teams and Enterprise plans. On a personal plan you can still share any Bot as a template, which copies the setup so each person raises their own Bot.",
      },
      { type: "h2", text: "What it costs", href: "https://docs.grok.com/x-subscription/pricing", badge: "OFFICIAL" },
      {
        type: "p",
        text: "Grok Bot is included in The X Subscription on Premium ($30 a month), Super ($100) and Ultra ($200) in the US; it isn’t on Free or Plus. Usage comes from a weekly pool shared across Grok, Grok Bot and Grok Build. Past that, Additional Usage draws on prepaid top-up credit, and a monthly additional-usage limit can cap it.",
      },
      {
        type: "p",
        text: "Two cost tips from the founders guide: “Every 15 minutes is 96 runs a day,” so trigger on a webhook or a signal where you can; and computer use “gets pricey,” so have the Bot use an app or API when one exists.",
      },
      { type: "h2", text: "How this guide would start" },
      {
        type: "ul",
        items: [
          "Week one: import Sell Bot or Stalk Bot, connect read-only accounts, and keep every send as a draft.",
          "Week two: correct it in the open. Anything you fix twice should become a saved instruction or skill.",
          "Week three: add one routine on a signal, not a tight schedule.",
          "Only then add a second Bot, and give it a clear handoff to the first.",
          "Interview Marketplace Bots before importing: “What do you do and how do you do it?”",
        ],
      },
      { type: "h2", text: "Where to go next" },
      {
        type: "ul",
        items: [
          "/bots: browse the Marketplace listings named above.",
          "/getting-started: set up your first Bot.",
          "/routines: schedules, triggers and routine math.",
          "/pricing: plans and the weekly usage pool.",
          "/team-bots: when the team grows.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. Small businesses
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-for-small-businesses",
    title: "Grok Bot for Small Businesses: Connectors, Real Examples and Where to Start",
    seoTitle: "Grok Bot for Small Businesses: Connectors and Examples",
    description:
      "Grok Bot’s small business connectors by area (QuickBooks, Gusto, HubSpot, Shopify, Google Ads and more), real owner examples, costs, and a safe way to start.",
    ogTitle: "Grok Bot for Small Businesses",
    ogDescription: "Finance, sales, store and growth connectors, with real examples from small teams.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Small business",
    group: "role",
    related: [
      { href: "/plugins", label: "Plugins & connectors" },
      { href: "/pricing", label: "Pricing" },
      { href: "/trust-and-cost", label: "Trust & cost" },
      { href: "/getting-started", label: "Getting started" },
    ],
    blocks: [
      {
        type: "p",
        text: "A small business runs on a handful of tools: the books, payroll, a CRM, a store, ads. The work is keeping them in step, and that usually falls on the owner.",
      },
      {
        type: "p",
        text: "On December 2, 2026, SpaceXSI announced a set of Grok Bot connectors aimed at exactly this. This post lists them by area, walks through the owner examples in the announcement, and suggests a cautious way to start.",
      },
      { type: "h2", text: "The connectors, by area", href: "https://grok.com/news/grok-bot-small-business-connectors", badge: "OFFICIAL" },
      {
        type: "table",
        headers: ["Area", "Connectors", "What the announcement says a Bot can do"],
        rows: [
          ["Finance, accounting and payroll", "QuickBooks, Gusto", "Understand your finances, draft invoices, and manage payroll information"],
          ["Sales and leads", "GoHighLevel, HubSpot, Zoho, WhatsApp Business, Jobber", "Follow up with leads, manage your pipeline, and message customers"],
          ["Store", "Shopify", "Check sales, manage orders, and update your store"],
          ["Growth", "Google Search Console, Google Analytics, Google Ads, TikTok Business", "Understand what brings customers to your site and create content and campaigns"],
        ],
      },
      {
        type: "p",
        text: "The announcement notes that QuickBooks, Google Search Console, Google Analytics and Google Ads were the most recent additions.",
      },
      {
        type: "quote",
        text: "“Grok Bot has made my small business function and appear as one of the big players in my space, with less staff than I had before.” (David Harrison, FitManager)",
      },
      { type: "h2", text: "Finance: from scattered data to a P&L" },
      {
        type: "p",
        text: "The announcement suggests starting with who still owes you: a Bot can check outstanding invoices, draft payment reminders, and explain how they affect your cash position.",
      },
      {
        type: "p",
        text: "FitManager sells body-scan systems to gyms, clinics and retail stores with a team of four. David Harrison’s finance Bot pulls billing from Stripe, expenses from Mercury and accounting data from QuickBooks to build a P&L, and a separate strategy Bot uses it to help develop a three-year plan.",
      },
      {
        type: "quote",
        text: "“I just said, give me a P&L, start working on something like that. I didn’t even know what a P&L really was at the time.” (David Harrison, FitManager)",
      },
      { type: "h2", text: "Sales and leads: a fast first answer" },
      {
        type: "p",
        text: "A Bot can follow up with a new lead, ask what they need, check your team’s availability before offering an appointment, and brief whoever picks up the conversation.",
      },
      {
        type: "p",
        text: "At Blackridge Film, a window film company in South Florida, Jordan Riger uses sales Bots to qualify leads through GoHighLevel and get them booked in. He is testing four sales personas to see which earns the most bookings and closed jobs.",
      },
      {
        type: "quote",
        text: "“We have an automation through GoHighLevel that sends them a text, and then one of our sales agents reaches out. Each one has its own name and its own personality.” (Jordan Riger, Blackridge Film)",
      },
      { type: "h2", text: "Store: orders that don’t wait on you" },
      {
        type: "p",
        text: "Tom Charlebois runs IodinePure and Nutarniq, selling to more than 200 clinics with a team of four. Coordinating large orders with his manufacturer used to be, in his words, “a huge bottleneck.”",
      },
      {
        type: "p",
        text: "Now his Bot posts each order in a Slack channel shared with the manufacturer. When the manufacturer replies with a tracking number, the Bot adds it to the order in Shopify, which notifies the customer. It is a good pattern to copy: the Bot owns the handoff, people still pack the boxes.",
      },
      { type: "h2", text: "Growth: search and ads on a schedule" },
      {
        type: "p",
        text: "With the growth connectors, Bots can review search performance, study competing sites and write content to fill gaps, on a regular schedule, asking for approval before changes go live.",
      },
      {
        type: "p",
        text: "Tom uses his Bot as his SEO team. According to the announcement, in a couple of weeks it reworked all 99 articles on one site and 163 on the other, rewriting meta tags, renaming images and improving mobile site speed.",
      },
      {
        type: "quote",
        text: "“It pays for itself just on the sales that I’ve gotten from SEO.” (Tom Charlebois, IodinePure and Nutarniq)",
      },
      { type: "h2", text: "Lessons from SpaceXSI’s accounting Bots", href: "https://grok.com/news/grok-bot-accounting", badge: "OFFICIAL" },
      {
        type: "p",
        text: "A larger example is useful even for a small team. SpaceXSI built five accounting Team Bots, each owning one process. Their main lesson: Bots need the same documentation, onboarding and coaching as new employees, and a process people can’t run reliably won’t get better by handing it to a Bot.",
      },
      {
        type: "ul",
        items: [
          "Week one: build the Bot’s knowledge base and have it observe how the job is done.",
          "Week two: the Bot proposes actions and explains them, with a person approving.",
          "Week three: the Bot handles routine work and escalates exceptions.",
        ],
      },
      {
        type: "p",
        text: "They let Bots do lower-risk tasks on their own and require approval for sensitive actions such as issuing credits or refunds. A small business can use the same split.",
      },
      { type: "h2", text: "What it costs", href: "https://docs.grok.com/x-subscription/pricing", badge: "OFFICIAL" },
      {
        type: "table",
        headers: ["Plan (US, per month)", "Grok Bot included?"],
        rows: [
          ["Free ($0)", "No"],
          ["Plus ($8)", "No"],
          ["Premium ($30)", "Yes"],
          ["Super ($100)", "Yes"],
          ["Ultra ($200)", "Yes"],
        ],
      },
      {
        type: "p",
        text: "Usage comes from a weekly pool shared across Grok, Grok Bot and Grok Build. Beyond it, Additional Usage is paid from prepaid top-up credit, and you can set a monthly additional-usage limit. Alerts warn you but don’t stop usage, so set the limit if you want a hard stop. Team plans are priced per seat, and sharing one Bot with staff as a Team Bot needs a Team or Enterprise plan.",
      },
      { type: "h2", text: "How to start" },
      {
        type: "p",
        text: "The announcement’s advice is to begin with “a job you already know how to do well.” To connect your first app, open Connect apps in the Grok Bot sidebar on desktop, or next to the search bar on mobile, or ask your Bot to connect it.",
      },
      {
        type: "ul",
        items: [
          "Pick one job, such as invoice reminders or new-lead follow-up.",
          "Connect only the apps that job needs.",
          "Write down which decisions come back to you: refunds, discounts, payroll changes, anything a customer reads.",
          "Keep customer messages as drafts until the Bot has earned trust.",
          "Expand its responsibilities only as the work proves reliable.",
        ],
      },
      { type: "h2", text: "Where to go next" },
      {
        type: "ul",
        items: [
          "/plugins: the connector and plugin directory.",
          "/pricing: plans and usage in detail.",
          "/trust-and-cost: approvals and spending controls.",
          "/getting-started: your first Bot, step by step.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. Video editing
  // ---------------------------------------------------------------------------
  {
    slug: "grok-bot-for-video-editing",
    title: "Grok Bot for Video Editing: From Raw Footage to a Finished Cut",
    seoTitle: "Grok Bot for Video Editing: Video Editor and Motion Bots",
    description:
      "How Grok Bot edits short-form video: the official Video Editor workflow, the Motion Video Editor listing, other video Bots, and what stays with you.",
    ogTitle: "Grok Bot for Video Editing",
    ogDescription: "Edit plans, approvals, code-built cuts and the Bots that do the work.",
    publishedAt: DATE,
    modifiedAt: DATE,
    category: "Video",
    group: "role",
    related: [
      { href: "/bots/video-editor", label: "Video Editor Bot" },
      { href: "/bots/hyperframes-video-studio", label: "Motion Video Editor" },
      { href: "/bots", label: "Bot Marketplace" },
      { href: "/jobs", label: "Jobs" },
    ],
    blocks: [
      {
        type: "p",
        text: "For many creators, recording is fast and editing is where the work piles up. The official video editing guide, written by Ethan Ng on SpaceXSI’s Creator Partnerships team, puts a number on it: each talking-head video took him one or two hours to edit, longer with B-roll, captions, music and zooms.",
      },
      {
        type: "p",
        text: "His answer was a Bot that plans the edit, waits for approval, and does the cutting on its own computer. This post covers that workflow, the Motion Video Editor listing in the Marketplace, and where Grok Bot’s built-in video creation fits.",
      },
      { type: "h2", text: "What the Video Editor Bot does", href: "https://grok.com/guides/bot/grok-bot-for-video-editing", badge: "OFFICIAL" },
      {
        type: "ul",
        items: [
          "Matches footage to your script. It transcribes the raw video, lines up each spoken line with the script, and picks the best take.",
          "Sends an edit plan first: cuts, cropping, zooms, B-roll placement, which caption words get emphasis, whether an end card is needed, and a few song options. Nothing is cut until you say yes.",
          "Builds the edit in code with Remotion and FFmpeg, so a revision like moving a caption is a small change, not a re-edit.",
          "Checks its own work for audio sync, visual glitches and loudness, and confirms anything flagged against extracted frames and audio.",
          "Leaves originals alone. It works on copies and never uses anything on your hard no list.",
        ],
      },
      {
        type: "p",
        text: "The Marketplace listing (/bots/video-editor) sums it up: it “sends an edit plan for your yes before cutting, checks every cut for sync and glitches, and never posts.”",
      },
      { type: "h2", text: "How an edit runs" },
      {
        type: "p",
        text: "A typical request is raw talking-head footage, the script and a sentence or two of context. Sometimes he attaches another creator’s video whose pacing he wants to borrow. He reads the edit plan “the way I’d read notes from a human editor,” then approves.",
      },
      {
        type: "p",
        text: "In his experience the first version is about 90% of the way there, and a complete edit takes around 30 minutes of the Bot’s time, not his. One weekend he handed over ten raw files; the Bot ran the edits in parallel using cloud agents and returned ten finished videos in about two hours.",
      },
      {
        type: "p",
        text: "These are one author’s results with his own footage and style. Expect your first few edits to need more correction while the Bot learns.",
      },
      { type: "h2", text: "Setting it up" },
      {
        type: "ul",
        items: [
          "Add the Bot: find it in the Marketplace, click Import Bot, then Add to Grok Bot.",
          "Answer the setup questions, one at a time: what to call you, which folders and accounts to use, your editing style, and anything it should never use.",
          "Show it your style: give it a handful of videos you’ve edited (the author started with about ten) and have it describe your style back. Correct it before the first real edit.",
          "Send footage and a script. Raw vertical talking-head footage works best.",
          "Approve the plan, review the cut, ask for changes in plain words, then download and post it yourself.",
        ],
      },
      {
        type: "p",
        text: "Under the hood, the Bot uses FFmpeg out of the box and installs Whisper, Remotion and SyncNet the first time it needs them. It checks those tools before every edit, because a computer update can remove them.",
      },
      { type: "h2", text: "Motion Video Editor", href: "https://grok.com/marketplace/bots/hyperframes-video-studio", badge: "MARKETPLACE" },
      {
        type: "p",
        text: "If your work leans toward motion effects and titles rather than talking heads, the Marketplace has Motion Video Editor by James Russo, listed under Design. Its listing reads:",
      },
      {
        type: "quote",
        text: "“Grok Bot now can edit your video with tools like HyperFrames. Bring your footage, let agents cut and trim them, add motion effects, animated titles, hooks, transitions. Then view and continue to iterate on the edits through Grok, or open your preferred tool to fine tune elements and timeline manually.”",
      },
      {
        type: "p",
        text: "We haven’t found official documentation for the HyperFrames side of this listing, so treat the description as the creator’s summary. As with any Marketplace Bot, this guide suggests asking it “What do you do and how do you do it?” before giving it real footage.",
      },
      { type: "h2", text: "Other video Bots in the Marketplace" },
      {
        type: "table",
        headers: ["Bot", "Creator", "What the listing says it does"],
        rows: [
          ["Video Editor (/bots/video-editor)", "Ethan Ng", "Edits short vertical talking-head videos; plan first, never posts"],
          ["Motion Video Editor (/bots/hyperframes-video-studio)", "James Russo", "Cuts, trims, motion effects, animated titles, hooks and transitions"],
          ["Director Bot (/bots/video-director)", "Xi Yan", "Turns briefs into short films, ads, explainers, music videos and more"],
          ["Video Edit Desk (/bots/best-video-editor)", "X Freeze", "Cut clips, burned-in captions and platform-sized exports; never overwrites the original"],
          ["Clip Bot (/bots/clip-bot)", "This Week in AI", "Finds the best moments in a long recording and cuts captioned clips"],
          ["Stills & Clips Desk (/bots/image-gen-bot)", "Matt Palmer", "Pulls stills, thumbnails and short clips from footage, with captions and alt text"],
        ],
      },
      { type: "h2", text: "Editing versus generating video", href: `${DOCS}/files-and-results#create-images-and-videos`, badge: "OFFICIAL" },
      {
        type: "p",
        text: "Grok Bot can also create short clips from a description or images, but that is a different tool. The docs say clips run 1 to 15 seconds (6 by default), are 480p unless you ask for 720p, and are saved as MP4.",
      },
      {
        type: "p",
        text: "The docs also say generated videos “look filmed” and “aren’t made for motion graphics, title cards, slideshows, product or app demos, charts, or anything that needs exact text, timing, or brand assets.” For those, an editing Bot working from your footage is the better fit.",
      },
      {
        type: "ul",
        items: [
          "Attachments: the desktop app accepts video up to 1 GB each, and up to 20 attachments per message.",
          "Larger projects: store footage in a connected drive and tell the Bot which folder to use.",
          "Results: ask for the file plus a short note on what changed between versions.",
        ],
      },
      { type: "h2", text: "What stays with you" },
      {
        type: "p",
        text: "In the guide’s framing, you still choose the story, record it, approve the plan and decide what goes live. The Bot takes the cutting, captioning and syncing in between. This guide would add one rule: keep publishing manual. The Video Editor Bot never posts, and that is the right default for any video Bot you use.",
      },
      { type: "h2", text: "Where to go next" },
      {
        type: "ul",
        items: [
          "/bots/video-editor: the official Video Editor listing.",
          "/bots/hyperframes-video-studio: Motion Video Editor.",
          "/bots: browse every Marketplace Bot.",
          "/jobs: more jobs you can hand to a Bot.",
          "/trust-and-cost: how long-running edits draw on usage.",
        ],
      },
    ],
  },
];
