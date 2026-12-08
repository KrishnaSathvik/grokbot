import type { ReferenceDoc } from "@/lib/content/types";

const CHANGELOG = "https://grok.com/product/bot/changelog";

export const PAGES_DOC: ReferenceDoc = {
  href: "/pages",
  eyebrow: "Pages",
  title: "Grok Bot Pages: live documents and dashboards your Bot builds",
  seoTitle: "Grok Bot Pages: Live Dashboards, Sharing and Buttons",
  description:
    "What Grok Bot Pages are, how to make, edit and share them, live data from connected apps, comments, routine and action buttons, and ideas for dashboards.",
  ogTitle: "Grok Bot Pages, explained",
  ogDescription:
    "Reports, trackers and dashboards a Bot builds and keeps current, with live data, comments and buttons.",
  intro:
    "A Page is something a Bot builds for you to read and use: a report, a memo, a dashboard, a tracker or an explainer. Since release 1.7.0 on December 3, 2026, Pages can pull live data from your connected apps, take comments on any part, and carry buttons that run routines or take actions after you confirm. This page covers how they work and how to use them well.",
  checkedAt: "2026-12-08",
  sections: [
    {
      id: "what-a-page-is",
      title: "What a Page is",
      blocks: [
        {
          type: "p",
          text: "The docs describe a Page as something a Bot builds for you to read, such as a report, a memo, a dashboard, a tracker or an explainer. It can hold text, tables, charts, and controls like filters and switches.",
        },
        {
          type: "p",
          text: "A Page lives in the Bot’s Library, so you can come back to it and share it. Grok Bot 1.0 (November 11, 2026) introduced interactive Pages that you can edit together or ask a Bot to keep updated.",
        },
        {
          type: "p",
          text: "Controls on a Page change what you see, not what the Page holds. Nothing you do with a filter or switch is saved. To change the Page itself, you ask the Bot.",
        },
      ],
    },
    {
      id: "make-and-edit",
      title: "Making, opening and editing a Page",
      blocks: [
        {
          type: "p",
          text: "Ask the Bot in chat. Say what the Page is for and what should be on it. The docs give examples like these:",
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
          text: "The Bot posts the Page in the chat as a card with its title and Open. On desktop, the Page fills the window and the chat stays open in a smaller panel beside it, labeled Message about and the Page’s title. You can also ask a Bot to create or update a Page from a routine.",
        },
        { type: "h3", text: "Comment on any part" },
        {
          type: "p",
          text: "Release 1.7.0 added comments: click or select any part of a Page, leave a comment, and the Bot edits that spot. You can comment on as many parts as you like and send them all at once. On a Team Bot, teammates’ comments on its Pages reach the Bot (release 1.0.1).",
        },
        { type: "h3", text: "How edits behave" },
        {
          type: "ul",
          items: [
            "The Bot edits the same Page, so everyone who can open it sees the change.",
            "When the Bot updates a Page, the earlier card says Updated below.",
            "If you have the Page open while the Bot rewrites it, a New updates available pill loads the latest version at your scroll position.",
            "Bots write a Page once and edit only the part you change, and they batch edits and recover when an edit fails.",
            "Editing keeps the Page’s summary, link preview card, live data and visualizations. Printing or saving as PDF includes the whole Page.",
            "To rename a Page you made, click its title, type a new name and press Enter.",
          ],
        },
      ],
    },
    {
      id: "live-data-and-buttons",
      title: "Live data, routine buttons and action buttons",
      blocks: [
        {
          type: "p",
          text: "Release 1.7.0 (December 3, 2026) turned Pages from snapshots into working surfaces. The release notes list these changes:",
        },
        {
          type: "table",
          headers: ["Capability", "What the release notes say"],
          rows: [
            ["Live data", "Pages can pull live data from your connected apps. Open a Page and the numbers are current, without asking a Bot to update it first."],
            ["Each viewer sees their own data", "Each person who opens the same Page sees their own data from their own connected apps, which makes one Page work for a whole team."],
            ["Routine buttons", "Buttons on a Page can run a Bot’s routines, such as following up on every overdue invoice."],
            ["Action buttons", "Buttons can take an action in a connected app, like sending a message you’ve reviewed, after you confirm."],
            ["First-use permission", "The first time a Page reads, changes or runs something in a connected app, it asks you once for that Page."],
            ["Routines that refresh", "Routines can keep a Page current by updating just the numbers and rows, leaving your layout as it is."],
          ],
        },
        {
          type: "p",
          text: "The per-viewer data rule matters for sharing. A teammate who opens your pipeline Page sees numbers from their own connected apps, not from yours.",
        },
      ],
    },
    {
      id: "visuals",
      title: "Charts, images, themes and language",
      blocks: [
        {
          type: "ul",
          items: [
            "Pages can use D3 and three.js for richer charts, maps and 3D views (1.7.0).",
            "You can add photos, screenshots, generated images and your brand colors to a Page, so it’s ready to share (1.7.0).",
            "Shared Pages have a title bar button, Switch to dark theme or Switch to light theme, that remembers your choice (0.79.3, November 6).",
            "Pages follow the app’s language for the words, numbers and dates they draw. A Page opened in a browser draws its frame in the reader’s language (1.7.0).",
            "Links inside a Page open in your browser, and Pages show their title and the Grok Bot icon in the browser tab.",
          ],
        },
      ],
    },
    {
      id: "library",
      title: "Finding Pages later: the Library",
      blocks: [
        {
          type: "p",
          text: "On desktop, press Cmd/Ctrl+K and type a Page’s title. Each Bot also has a Library: click the Bot’s name at the top of the chat and open the Library tab. It lists Pages, files and apps the Bot made, newest first, and you can filter by Pages, Media, Links, Files, Apps or Pinned.",
        },
        {
          type: "p",
          text: "A Page you have shared shows a mark on its row. On a Team Bot, the desktop Library lists what the Bot made for you under Private to you, and Pages shared with your team plus the Bot’s own files under Bot’s files.",
        },
        {
          type: "p",
          text: "If you are on more than one team, Pages from a personal Bot go to the Library of the team you are using (release 1.0.3).",
        },
      ],
    },
    {
      id: "sharing",
      title: "Sharing a Page",
      blocks: [
        {
          type: "p",
          text: "A new Page is private to you until you share it. On desktop, open the Page and click Share, or choose Share… from its menu in the Library.",
        },
        {
          type: "table",
          headers: ["Option", "Who can open the Page"],
          rows: [
            ["People you invite", "You and the teammates and groups you add, each with Viewer access. On a personal account this option is Only you."],
            ["Your team", "Everyone on your team. Some teams also see an option for everyone in their organization."],
            ["Anyone with the link", "Anyone, with no sign-in needed."],
          ],
        },
        {
          type: "p",
          text: "Everyone you share with can read the Page and use its controls. Only the Bot can change it.",
        },
        {
          type: "p",
          text: "A Page shared with anyone who has the link opens at its own address on pages.grok.bot, based on the Page’s title. The address stays the same when you rename the Page, and you can’t choose a custom address yet. The docs say to share this way only when the Page holds nothing private.",
        },
        {
          type: "p",
          text: "To see every Page you have shared, open the shared resources area of the dashboard and find Grok Bot Pages. Each row shows the Page, its Visibility and the Date. Deleting a Page there means anyone with the link loses access.",
        },
        {
          type: "p",
          text: "Team admins control Page sharing inside the team: Anyone on the team, Specific teammates, or Off.",
        },
      ],
    },
    {
      id: "availability",
      title: "Availability and limits",
      blocks: [
        {
          type: "table",
          headers: ["Topic", "What the official sources say"],
          rows: [
            ["Enterprise teams", "Release 1.7.0 (December 3, 2026): Pages are now available on Enterprise teams. Public link sharing is off for Enterprise teams; share with your team or invitees instead."],
            ["Rollout", "The docs say Pages is rolling out gradually. If you don’t see Pages, update Grok Bot to 0.60.0 or later on your computer and 1.14.0 or later on your phone."],
            ["Personal space", "Pages in your personal space can’t be team-shared. Keep them private or share them with anyone who has the link."],
            ["Where Pages can be made", "The Bot can make Pages in any chat that is allowed to save its work (release 1.4.0)."],
            ["Saving controls", "Filters and switches are not saved. Ask the Bot to change the Page itself."],
          ],
        },
        {
          type: "p",
          text: "The files-and-results docs page still says Pages isn’t available on Enterprise teams yet. The newer 1.7.0 release notes say it now is. If your team’s app doesn’t show Pages, check your version first.",
        },
      ],
    },
    {
      id: "dashboard-ideas",
      title: "Practical ideas for dashboards (this guide’s advice)",
      blocks: [
        {
          type: "p",
          text: "These are suggestions from this guide, not product features. Each uses capabilities listed above.",
        },
        {
          type: "table",
          headers: ["Idea", "How to set it up", "Keep in mind"],
          rows: [
            ["Weekly funnel", "Ask for signups, trials and conversions for the last 30 days, pulled live from your analytics app, with a filter by channel.", "Agree the metric definitions in the chat first, so the Page matches the numbers people already use."],
            ["Team pipeline view", "One shared Page that reads each viewer’s own CRM data, so every rep sees their own deals.", "Because each viewer sees their own data, write the Page’s headings so they make sense for anyone opening it."],
            ["Overdue invoices", "A table of overdue invoices with a button that runs a follow-up routine.", "Keep the routine drafting, not sending, until you trust it."],
            ["Launch tracker", "Open tasks, owners and status, refreshed by a daily routine that updates only rows and numbers.", "Pin it in the Library so the team finds the same Page each time."],
            ["Inbox or support queue", "Items that need a reply, with an action button that sends a reply you have reviewed.", "The button confirms before it acts. Read each draft rather than confirming in bulk."],
          ],
        },
        {
          type: "ul",
          items: [
            "Start read-only. Let a new Page read data for a week before you add buttons that change anything.",
            "Grant the first-use permission per Page deliberately. A Page that asks to change or run something should have a clear reason to.",
            "Use comments for layout fixes. Select the chart or row that is wrong and say what you want, instead of describing it in chat.",
            "Before sharing by public link, check that no table, screenshot or image holds customer or internal data.",
            "Name Pages for what they answer, such as “Q4 pipeline by stage”, so Cmd/Ctrl+K search finds them.",
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Files and results: Pages (docs)", href: "https://docs.grok.com/grok-bot/files-and-results" },
    { label: "Grok Bot for teams and enterprises: Page sharing (docs)", href: "https://docs.grok.com/grok-bot/teams-and-enterprises" },
    { label: "Introducing Grok Bot 1.0 (news)", href: "https://grok.com/news/grok-bot-1-0" },
    { label: "Grok Bot release notes (1.7.0 and earlier)", href: CHANGELOG },
  ],
  related: [
    { label: "Routines", href: "/routines" },
    { label: "Team Bots", href: "/team-bots" },
    { label: "Plugins and connectors", href: "/plugins" },
    { label: "What’s new", href: "/whats-new" },
  ],
};
