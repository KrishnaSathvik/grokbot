/** Public Grok Bot projects for /in-the-wild. Verified against public sources on lastChecked. */

export type WildSource = "Official" | "X" | "GitHub" | "Medium" | "Marketplace";
export type WildStatus = "Official" | "Community";
export type WildSection = "guides" | "marketplace" | "community";
export type WildEvidence =
  | "Official guide"
  | "Official Marketplace"
  | "Official news"
  | "Public repository"
  | "Community index"
  | "Public X-derived record";

export type WildFilter =
  | "All"
  | "Official"
  | "X"
  | "GitHub"
  | "Medium"
  | "Marketplace"
  | "Engineering"
  | "Marketing"
  | "Personal";

export const WILD_FILTERS: WildFilter[] = [
  "All",
  "Official",
  "X",
  "GitHub",
  "Medium",
  "Marketplace",
  "Engineering",
  "Marketing",
  "Personal",
];

export const WILD_SECTIONS: Array<{ id: WildSection; label: string; title: string; blurb: string }> = [
  {
    id: "guides",
    label: "From SpaceXSI",
    title: "Official guides and case studies",
    blurb: "Multi-Bot setups published by SpaceXSI authors as guides, plus customer and internal stories from the official news page. Figures in them are as reported by the authors.",
  },
  {
    id: "marketplace",
    label: "Marketplace",
    title: "Importable bots worth studying",
    blurb: "Hand-picked templates from the public Marketplace. Import them, then tighten permissions before anything can send or spend.",
  },
  {
    id: "community",
    label: "Community",
    title: "Directories, playbooks and experiments",
    blurb: "Public repos and community indexes, not run by SpaceXSI. Useful for discovery and contribution—not product certification.",
  },
];

export interface WildProject {
  slug: string;
  project: string;
  creator: string;
  source: WildSource;
  section: WildSection;
  whatItDoes: string;
  evidence: WildEvidence;
  status: WildStatus;
  lastChecked: string;
  lastCheckedLabel: string;
  href: string;
  /** Extra filter tags beyond source (Engineering / Marketing / Personal). */
  domains: Array<"Engineering" | "Marketing" | "Personal">;
  /** Longer summary for the detail page. */
  summary: string;
  /** Concrete takeaways for the detail page. */
  takeaways: string[];
  /** Job categories this relates to on /jobs. */
  relatedJobsHref?: string;
  relatedGuideHref?: string;
}

const CHECKED = "2026-12-08";
const CHECKED_LABEL = "Dec 8, 2026";

/** Date the grokbot.dev feed (api/v1/feed.json) was last generated when we read it. */
const GROKBOT_DEV_FEED_DATE = "Oct 21, 2026";

type WildInput = Omit<WildProject, "source" | "section" | "evidence" | "status" | "lastChecked" | "lastCheckedLabel">;

const checked = { lastChecked: CHECKED, lastCheckedLabel: CHECKED_LABEL };

/** Official guide at grok.com/guides/bot/... */
function guide(p: WildInput): WildProject {
  return { ...p, source: "Official", section: "guides", evidence: "Official guide", status: "Official", ...checked };
}

/** Official announcement or case study at grok.com/news/... */
function news(p: WildInput): WildProject {
  return { ...p, source: "Official", section: "guides", evidence: "Official news", status: "Official", ...checked };
}

/** Official Bot Marketplace listing at grok.com/marketplace/bots/... (creators may be SpaceXSI staff or outside builders). */
function marketplace(p: WildInput): WildProject {
  return {
    ...p,
    source: "Marketplace",
    section: "marketplace",
    evidence: "Official Marketplace",
    status: "Official",
    ...checked,
  };
}

/** Community GitHub repository. Existence confirmed from its README on raw.githubusercontent.com. */
function repo(p: WildInput): WildProject {
  return { ...p, source: "GitHub", section: "community", evidence: "Public repository", status: "Community", ...checked };
}

/** Community use case indexed on grokbot.dev from a public X post. */
function indexedFromX(p: WildInput): WildProject {
  return { ...p, source: "X", section: "community", evidence: "Community index", status: "Community", ...checked };
}

const GROKBOT_DEV_NOTE = `Indexed on grokbot.dev, an independent community directory (its feed was last generated ${GROKBOT_DEV_FEED_DATE}). The claims are the original poster’s, as summarized by grokbot.dev; we have not reproduced them.`;

export const WILD_INTRO =
  "A curated look at real Grok Bot work in public: SpaceXSI guides and case studies, Marketplace templates you can import, and community directories and experiments. We write what each one actually does—and where human approval still matters.";

const GUIDE_PROJECTS: WildProject[] = [
  guide({
    slug: "rankem-mobile-game-studio",
    project: "Rank'em mobile game studio",
    creator: "Ryan Perry",
    whatItDoes:
      "Six Bots run a mobile game studio: an orchestrator, analytics and user acquisition, ad creatives, app engineering, infra and deploys, and an overnight bug fixer. The author reports Rank’em passed 1,000 downloads across iOS and Android in the week he wrote it.",
    href: "https://grok.com/guides/bot/grok-bot-for-mobile-app-development",
    domains: ["Engineering", "Marketing"],
    summary:
      "Ryan Perry’s guide argues the game itself is about 15% of a mobile studio’s work. He wrote six seats out as job descriptions and gave one to each Bot, with the Mobile Orchestrator owning App Store and Google Play and routing work between the other five. The download figure is author-reported.",
    takeaways: [
      "Each Bot’s system prompt reads like a role: the lane it owns and the work it refuses.",
      "Only the Analytics Agent may declare a finding; the Creatives Agent never buys media itself.",
      "Nothing reaches players without going through the deploy Bot.",
      "The author calls Bot-to-Bot handoffs the feature that turns separate Bots into a team.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/how-it-works",
  }),
  guide({
    slug: "grok-bot-engineering-fleet",
    project: "Grok Bot engineering fleet",
    creator: "Lingxi Li",
    whatItDoes:
      "Five engineer Bots, each owning one area, launch and supervise cloud coding agents, check PRs every 30 minutes, and hand merge decisions back to a human unless confidence is high and blast radius low. The author reports building Grok Bot iOS v0 in three weeks.",
    href: "https://grok.com/guides/bot/grok-bot-for-engineering",
    domains: ["Engineering"],
    summary:
      "The engineering guide describes specialist Bots (iOS, desktop, Android, infrastructure, harness) that track work in a shared Notion database of PRs, plus an operations Bot that holds 5 a.m. one-on-ones, runs postmortems and onboards new Bots. Productivity figures, including going from 15 to more than 200 cloud agents managed at once, are SpaceXSI-reported.",
    takeaways: [
      "Every 30 minutes the Bots check each PR for review findings, failing CI and merge conflicts.",
      "A PR merges automatically only when the review is highly confident and the blast radius is low; otherwise the author reviews it.",
      "Bots perform best focused on one domain, because their specs are sharper inside the area they own.",
      "Nightly audits at 3 a.m. turn code cleanup into a daily stream of PRs.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/trust-and-cost",
  }),
  guide({
    slug: "six-bot-marketing-team",
    project: "Six-Bot marketing team",
    creator: "Josh Kim",
    whatItDoes:
      "Market Researcher, Product Marketer, Performance Marketer, Website Ops, Marketing Analyst and a Project Manager Bot carry work from competitor research to Google Docs briefs, Google Ads shells, website PRs and a scoreboard.",
    href: "https://grok.com/guides/bot/grok-bot-for-marketing",
    domains: ["Marketing"],
    summary:
      "Josh Kim walks a fictional airline, X-Air, through the full loop: research, positioning, a landing page PR, ad shells and an analyst read. The Project Manager Bot runs handoffs so he is not trafficking five specialist chats himself, and he keeps the judgment calls.",
    takeaways: [
      "Each Bot has a job description; the guide says one generalist chat gets bloated and forgets why you hired it.",
      "The Marketing Analyst recommends what to scale or cut but does not change a live ad, bid or budget.",
      "Website Ops ships page changes as pull requests on the marketing site.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/getting-started",
  }),
  guide({
    slug: "enterprise-gtm-bot-team",
    project: "Enterprise GTM Bot team",
    creator: "Krista Letz",
    whatItDoes:
      "A Chief of Staff plus prospecting, per-account customer expert, forecasting, slides and sales coach Bots, connected to Salesforce, Gmail, Slack, Granola, Gong, Figma and more.",
    href: "https://grok.com/guides/bot/grok-bot-for-gtm",
    domains: ["Marketing"],
    summary:
      "Krista Letz turned an internal Notion doc into this guide to running Enterprise GTM at SpaceXSI. The Chief of Staff owns meeting prep and post-call drafts and orchestrates the rest; the prospecting Bot drafts outreach in Gmail overnight; the forecasting Bot keeps Salesforce opportunity notes current from calls and Slack.",
    takeaways: [
      "Run one customer expert Bot per strategic account, watching its Slack channels, calls and email.",
      "The weekly media rundown prompt asks setup questions once and reuses the answers every run.",
      "The slides Bot keeps a master deck in Figma and copies it per customer.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/getting-started",
  }),
  guide({
    slug: "pm-agent-team",
    project: "PM agent team",
    creator: "Kevin Niparko",
    whatItDoes:
      "A Chief of Staff, an engineering manager with five engineering Bots, a data analyst, a PM Bot and a recruiter, plus an hourly “attention list” built from Slack, email, meetings and calendar.",
    href: "https://grok.com/guides/bot/grok-bot-for-pms",
    domains: ["Engineering"],
    summary:
      "Product manager Kevin Niparko describes the attention list as a work primitive that emerges from what you are actually doing, unlike a weekly goals doc that goes stale. Agents use it as a filter for which threads deserve his attention. His most-used Bot is a data analyst connected to the warehouse that answers in charts.",
    takeaways: [
      "The attention-list prompt reviews email, Slack, Granola and calendar every hour.",
      "The Chief of Staff is the only generalist and stays quiet if nothing changed.",
      "The engineering manager Bot delegates work to engineering Bots rather than coding itself.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/how-it-works",
  }),
  guide({
    slug: "best-practices-for-team-bots",
    project: "Team Bot best practices",
    creator: "Eric Zakariasson",
    whatItDoes:
      "Five steps learned from building SpaceXSI’s most popular internal Team Bot, which provisions accounts and subscriptions for GTM, recruiting, engineering and support: wrap the API as an MCP, add onboarding, store behavior as skills, dogfood by simulation, and run a support channel.",
    href: "https://grok.com/guides/bot/best-practices-for-building-team-bots",
    domains: ["Engineering"],
    summary:
      "The account-provisioning tool started as a web app that was hard to put in a pipeline. Wrapping its API as an MCP let Bots use it with existing sign-in and permissions. A Slack support channel, answered by a routine using a /help skill, plus a daily routine that proposes /help updates, became the Bot’s feedback loop.",
    takeaways: [
      "Put hard limits, allowed domains and approval flows in the MCP itself instead of relying on the Bot to remember rules.",
      "Log every action—who asked, what was called, what happened—and let the Bot read those logs.",
      "Ask the Bot to simulate a new user’s onboarding before real users see it.",
      "The author’s summary: you can’t one-shot a great team Bot; ship small and build the feedback loop early.",
    ],
    relatedGuideHref: "/team-bots",
  }),
  guide({
    slug: "multiple-teams-of-grok-bots",
    project: "Project channels for Bot teams",
    creator: "Eric Zakariasson",
    whatItDoes:
      "An experimental pattern: each project gets a Grok Bot channel, a roster of up to six Bots and a row in Notion Projects and Tasks databases, coordinated by a Projects Manager Bot.",
    href: "https://grok.com/guides/bot/how-i-run-multiple-teams-of-grok-bots",
    domains: ["Engineering"],
    summary:
      "Short guide behind the Projects Manager Marketplace Bot. The manager’s Project Ops skill creates the project, opens the channel and staffs it, reusing existing Bots first. Bots mark stuck tasks Blocked and ping the author in the channel.",
    takeaways: [
      "Staffing rule: propose at most five Bots besides the PM, and create a new Bot only after the author says yes.",
      "The PM Bot mostly watches progress and keeps the databases current.",
      "The author labels it an experiment that has come to resemble a system built for humans.",
    ],
    relatedGuideHref: "/bots/projects-manager",
  }),
  guide({
    slug: "designing-grok-bot-with-grok-bot",
    project: "Designing Grok Bot with Grok Bot",
    creator: "John Bai",
    whatItDoes:
      "A designer’s four Bots—Figma Bro, Motion God, Experiments and Devbot—prototype ambient ways to open a Bot, tune the Bot character’s animation against the real spec file, and fill repetitive Figma layouts.",
    href: "https://grok.com/guides/bot/designing-grok-bot-with-grok-bot",
    domains: ["Engineering"],
    summary:
      "Experiments built three prototypes (a Bot in the Mac notch, one peeking from a desktop corner, one following the cursor) by delegating to Motion God and Devbot. Motion God built a localhost playground around the production animation spec so timing could be tuned by feel. None of the concepts shipped exactly as explored.",
    takeaways: [
      "Give a design Bot the real production asset instead of asking it to recreate one from a screenshot.",
      "Figma Bro works through the Figma MCP using exact positions and component structure, not eyeballing.",
      "The author’s view: the agents tighten the loop but do not replace design judgment.",
    ],
  }),
  guide({
    slug: "giving-grok-bot-a-voice",
    project: "Giving Grok Bot a voice",
    creator: "John Bai",
    whatItDoes:
      "A design walkthrough of voice in Grok Bot: dictation in chat, voice memos back from the Bot, voice calls with a summary and transcript, CarPlay and Tesla use, outbound calls on your behalf, and listening in on Google Meet.",
    href: "https://grok.com/guides/bot/giving-grok-bot-a-voice",
    domains: ["Personal"],
    summary:
      "John Bai explains the choices behind each voice surface. For outbound calls the team emphasized approval controls, a clear recap and access to the full conversation, so the person receiving the call knows who is calling and the requester keeps control of the outcome.",
    takeaways: [
      "A call leaves a summary in the chat and the full transcript for the reasoning.",
      "Outbound calls appear as an inline card alongside the Bot’s other work.",
      "The suggested first step is small: tap the mic and send one message by voice.",
    ],
    relatedGuideHref: "/features",
  }),
  guide({
    slug: "founder-bot-squad",
    project: "Founder Bot squad",
    creator: "Shub Gaur",
    whatItDoes:
      "Stalk Bot, DistroBot, Sell Bot, Triage Bot, Proto Bot, QA Bot and a personal Yap Bot hand work to each other across competitor research, marketing, the customer journey, bug fixes, prototypes and a 9 a.m. product rundown.",
    href: "https://grok.com/guides/bot/grok-bot-for-founders",
    domains: ["Engineering", "Marketing"],
    summary:
      "Shub Gaur, who says he has helped many startups set up Bots, lays out the squad he uses and what each saves; the headline figure of about 37 hours a week back is his estimate. Most of the Bots are on the Marketplace. Triage Bot is listed there as SWE.",
    takeaways: [
      "Stalk Bot uses public information and its own inboxes only, and never posts or contacts anyone.",
      "Sell Bot drafts everything; the founder still says send.",
      "Triage Bot hands bugs to cloud coding agents, but the founder approves what merges.",
      "Yap Bot learns your writing from drafts you edit, then becomes a skill every Bot uses when writing as you.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/team-bots",
  }),
  guide({
    slug: "grok-bot-for-work",
    project: "Four Bots for work",
    creator: "Josh Kim",
    whatItDoes:
      "Inbox Manager, Calendar EA, Intel Scout and Bot Boss cover communication, time and information, with Bot Boss as the single front door the other three report into.",
    href: "https://grok.com/guides/bot/grok-bot-for-work",
    domains: ["Personal"],
    summary:
      "Josh Kim shares the prompts for each Bot. Inbox Manager is read-only and escalates about three items that are both important and urgent. Intel Scout briefs him at 8 a.m. and 5 p.m. Bot Boss routes his asks and the specialists’ reports so he never talks to them directly.",
    takeaways: [
      "Inbox Manager could reply to everything, but the author set it to read-only.",
      "Intel Scout’s routine is created Disabled until he turns it on.",
      "Bot Boss drafts and then waits for approval on any send or calendar write.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/getting-started",
  }),
  guide({
    slug: "grok-bot-101-workflows",
    project: "Grok Bot 101 workflows",
    creator: "Matt Palmer",
    whatItDoes:
      "A DevRel engineer’s starter set: Tech Demos, an X-follower personal CRM in Notion, Arnold the strength-coaching Bot that replaced a vibe-coded app, an outer-loop Bot that writes prompts for cloud coding agents, and company search across Slack, Notion and GitHub.",
    href: "https://grok.com/guides/bot/grok-bot-101",
    domains: ["Engineering", "Personal"],
    summary:
      "The guide explains a Bot as an agent with a persistent cloud computer, then shows how permissions work: rules written in natural language, a separate review agent that can allow, block or escalate, and allow and block lists. It notes that a site logged into by one Bot is reachable by every other Bot.",
    takeaways: [
      "If an app can be split into inputs, logic and a datastore, the author suggests it may work better as a Bot.",
      "Keep messy context in an outer-loop Bot and hand coding agents a clean prompt.",
      "When a flow needs a CAPTCHA or 2FA, the Bot hands the desktop back to you.",
    ],
    relatedGuideHref: "/how-it-works",
  }),
  guide({
    slug: "legal-ops-workflows",
    project: "Legal Ops workflows",
    creator: "Kelly Noguchi",
    whatItDoes:
      "Counsel 1:1 prep and writeback, Slack triage, a Legal Review tracker enriched with Salesforce context, contract-system lookups, template inventory and weekly executive updates. Humans review every outbound message.",
    href: "https://grok.com/guides/bot/grok-bot-for-legal-ops",
    domains: [],
    summary:
      "SpaceXSI’s Legal Ops team lists the workflows it runs today. The Legal Review tracker moved from automation scripts into Grok Bot. In the contract system, Grok Bot helps move counsel-approved documents only on explicit request, with a preview and confirmation before any write.",
    takeaways: [
      "Before attorney 1:1s the Bot drafts an agenda with open questions, contradictions and blockers, then writes decisions back afterward.",
      "Procurement analytics attribute waiting time without turning it into a story about individual performance.",
      "An agent redirects people who post in a retired channel to the current intake channel.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/trust-and-cost",
  }),
  guide({
    slug: "recruiting-bots",
    project: "Recruiting Bots",
    creator: "Holly Dyche",
    whatItDoes:
      "Four Bots built at a recruiting offsite: Preppy briefs interviewers, Pulse drafts scorecards from transcripts, Scout sources candidates and drafts outreach, and eVal finds where candidates fail in the loop.",
    href: "https://grok.com/guides/bot/grok-bot-for-recruiting",
    domains: [],
    summary:
      "SpaceXSI’s recruiting team says adoption spread within a week. The Bots chain together: eVal sharpens the profile, Scout sources from it and adds leads to the ATS, Preppy briefs the interviewer, and Pulse drafts the scorecard before asking for the recruiter’s own take.",
    takeaways: [
      "Scout drafts multi-touch sequences, but the recruiter approves the send.",
      "Turn corrections into standing rules, such as outreach that is too salesy.",
      "The author says none of this replaces the recruiter; it clears time for candidate conversations.",
    ],
    relatedJobsHref: "/jobs",
  }),
  guide({
    slug: "support-queue-jobs",
    project: "Five support jobs",
    creator: "David Gan",
    whatItDoes:
      "Release tracking and feedback monitoring, bug reproduction with video, churn analysis, refunds reviewed against policy with approval, and custom reporting—then turned into hourly or daily routines.",
    href: "https://grok.com/guides/bot/grok-bot-for-support",
    domains: [],
    summary:
      "A short guide from SpaceXSI support, which says it handles thousands of tickets a day. It shows connectors being set up, five jobs with illustrative numbers, and an hourly routine that alerts when a support metric goes wrong.",
    takeaways: [
      "Ask the Bot to record a video of the bad state and write reproduction steps.",
      "Feed it the refund policy and have it grant or deny each request with your approval.",
      "Review routine results on your own schedule, including from the mobile app.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/routines",
  }),
  guide({
    slug: "hiring-team-bots-for-marketing",
    project: "Ten Team Bots for marketing",
    creator: "Joanie Martinez",
    whatItDoes:
      "A shortlist of Team Bots for marketing leaders—Customer Framing, Request Intake, Lead Follow-Up, Launch, Brand & Claims Review, Performance Report, Competitive Watch, Budget Pacing, Customer Story and Event—each tied to the decision problem it fixes.",
    href: "https://grok.com/guides/bot/hiring-team-bots-for-marketing",
    domains: ["Marketing"],
    summary:
      "The guide frames a Team Bot as one Bot, one job, one owner that checks with a person before anything that needs a yes. It includes a checklist for a first hire and a sample brief for the Performance Report Bot.",
    takeaways: [
      "A strong first Bot recurs weekly, ends in a decision and crosses two or more tools.",
      "You should be able to name what it must never do without asking.",
      "With fewer boxes ticked, start narrower, such as the Monday performance read alone.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/team-bots",
  }),
  guide({
    slug: "medical-editing-portal",
    project: "Medical editing portal",
    creator: "Koby Conrad",
    whatItDoes:
      "At Sunflower Clinic, three agents run a portal where physicians write medical content: a GM Bot owns the product, a Chief of Staff Bot works with the doctors, and a coding agent ships fixes as PRs.",
    href: "https://grok.com/guides/bot/grok-bot-for-managing-a-medical-editing-portal",
    domains: ["Marketing"],
    summary:
      "Because the content is high-stakes medical writing, the founder keeps physicians as authors. Agents are real users of the portal through its MCP server, and the guardrails live in the software: only the bylined author can submit an article, and the publishing Bot cannot approve anything itself.",
    takeaways: [
      "Have a person with taste build version one, then give one Bot the whole product read-only.",
      "Put rules like “only the author may approve” in permission checks, not prompts.",
      "Any body edit the Bot makes goes back to the author for approval.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/trust-and-cost",
  }),
  guide({
    slug: "seo-aeo-auditor",
    project: "SEO/AEO Auditor",
    creator: "Adam Tanguay",
    whatItDoes:
      "A Bot that crawls your site, checks public search data and AI answers, and returns a baseline audit with prioritized technical issues, competitor comparison and an optimization plan—then reruns it weekly.",
    href: "https://grok.com/guides/bot/grok-bot-for-seo-and-aeo",
    domains: ["Marketing"],
    summary:
      "The four-step guide: run a baseline audit from your URL, connect real data such as Google Search Console, Bing Webmaster Tools, Ahrefs or Semrush, make the audit a routine, then assign tasks from the plan. CMS edits require your approval.",
    takeaways: [
      "The guide states plainly that the Auditor can’t change your site without your authorization.",
      "Tell the Bot when you fix an issue so it can check the fix and update the baseline.",
      "Other routines to try: indexing pulse, competitor watch and a sweep of public mentions.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/bots/ai-search-visibility",
  }),
  guide({
    slug: "video-editor-bot",
    project: "Video Editor Bot",
    creator: "Ethan Ng",
    whatItDoes:
      "Turns raw vertical talking-head footage and a script into a captioned short with B-roll, motion graphics and music. It sends an edit plan for approval before cutting and never posts.",
    href: "https://grok.com/guides/bot/grok-bot-for-video-editing",
    domains: ["Marketing"],
    summary:
      "Ethan Ng packaged his own editing workflow as a Marketplace Bot. It builds the edit in code with Remotion and FFmpeg, checks every cut for sync, glitches and loudness, and works on copies of the footage. He reports ten edits run in parallel in about two hours.",
    takeaways: [
      "Nothing is cut or rendered until you approve the plan.",
      "Show it about ten of your past edits and correct its description of your style first.",
      "You still choose the story, record it and post it yourself.",
    ],
    relatedJobsHref: "/jobs",
  }),
  guide({
    slug: "performance-marketing-bots",
    project: "Performance marketing Bots",
    creator: "Miguel Cruz",
    whatItDoes:
      "The four Bots Grok Bot’s paid-media team runs internally: Fuse guards ad accounts, Tally answers “can you pull” requests from the warehouse, Leadsworth tracks lead pacing and Iris keeps creative threads moving.",
    href: "https://grok.com/guides/bot/grok-bot-for-performance-marketing",
    domains: ["Marketing"],
    summary:
      "Miguel Cruz describes standing up a new ad program with Bots handling demand research, media mix drafts, campaign structure, first-draft copy, conversion tracking and a reporting sheet. After launch, a morning check pings only when a channel overspends, goes to zero spend or loses conversions.",
    takeaways: [
      "Fuse exists to stop other Bots from clicking around an ad account or firing APIs hard enough to get it banned.",
      "Channel-specific Bots are easier to trust than one generalist across six platforms.",
      "Budget between personas stays the author’s call.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/bots/fuse",
  }),
  guide({
    slug: "linear-project-operations",
    project: "Linear project operations",
    creator: "Cristina Cordova",
    whatItDoes:
      "A Bot that reads Linear issues and customer requests, turns an agreed direction into issues with acceptance criteria, delegates scoped work to a connected coding agent, watches for the PR and drafts project updates.",
    href: "https://grok.com/guides/bot/grok-bot-for-linear",
    domains: ["Engineering"],
    summary:
      "The guide follows a failed-upload complaint from customer feedback to a reviewed change. The team decides the scope; the Bot keeps the plan, PR and update connected. A merged PR is recorded as merged, with release and verification as separate steps.",
    takeaways: [
      "Start with investigation or planning, and authorize implementation explicitly when ready.",
      "The Bot separates observed problems from proposed solutions and keeps source links.",
      "Discovery, planning and updates work without connecting a coding agent at all.",
    ],
    relatedGuideHref: "/plugins",
  }),
  guide({
    slug: "granola-meeting-workflows",
    project: "Granola meeting workflows",
    creator: "Angus Yang",
    whatItDoes:
      "Ten weekly workflows from Granola’s team: a ranked daily plan, prep notes written into the next Granola meeting, draft-only follow-ups, deal-risk checks and handing call-raised fixes to a coding agent.",
    href: "https://grok.com/guides/bot/grok-bot-for-granola",
    domains: ["Marketing"],
    summary:
      "Each workflow comes with a copyable prompt, and every draft links back to the meeting it came from. In the worked example, the Bot preps a customer check-in, drafts the recap in Gmail and Slack, and, once authorized, checks Linear and hands a CSV bug to a coding agent.",
    takeaways: [
      "The follow-up prompt says outright: don’t send anything.",
      "Prep notes stay out of Granola’s AI summary, so the notes reflect the conversation.",
      "An afternoon check flags anything you committed to that is still open.",
    ],
    relatedJobsHref: "/jobs",
  }),
  guide({
    slug: "clay-speed-to-lead",
    project: "Clay Speed to Lead test",
    creator: "Alex Lindahl",
    whatItDoes:
      "Clay’s self-serve test of how fast a team answers a lead: Clay enriches the email, posts a task in Slack, and Grok Bot fills out the customer’s demo request form, then times the reply to its own inbox.",
    href: "https://grok.com/guides/bot/grok-bot-for-clay",
    domains: ["Marketing"],
    summary:
      "The guide shows Grok Bot doing what Clay cannot do alone, such as filling web forms and logging into apps, while Clay supplies the data. It lists GTM use cases from outbound prospecting to territory planning and a short setup through Connect apps.",
    takeaways: [
      "Grok Bot can start a workflow in Clay and finish it somewhere else, such as a Notion database.",
      "Optional companion connectors (Gmail, Slack, Granola, Notion) make end-to-end plays possible.",
      "Describe the workflow and ask the Bot to build it in Clay.",
    ],
    relatedGuideHref: "/plugins",
  }),
  guide({
    slug: "founder-mode-sales-pack",
    project: "Founder Mode sales pack",
    creator: "Simon Lackowski",
    whatItDoes:
      "A founder-led sales setup pack: one chief of staff and eight specialist Bots in four folders, with 16 paused routines covering outreach, live deals, support inbox, insights, product, competitors and content.",
    href: "https://grok.com/guides/bot/grok-bot-for-founder-led-sales",
    domains: ["Marketing"],
    summary:
      "Simon Lackowski works with founders in the Grok for Startups program. Founder Mode merges the other Bots’ output into an 8 a.m. action list. Outreach Bot stages email and LinkedIn pairs and sorts prospects into KEEP, HOLD or DQ, never drafting to anyone in an active deal or marked do not contact.",
    takeaways: [
      "Gmail and Calendar are connected as drafts and read-only; social posts go out by hand.",
      "Proposals, pricing and contracts always need the founder’s approval.",
      "Product Bot opens draft pull requests through a cloud agent and never merges.",
    ],
    relatedJobsHref: "/jobs",
  }),
  guide({
    slug: "post-sales-chief-of-staff",
    project: "Post-sales chief of staff",
    creator: "Blake Schuller",
    whatItDoes:
      "One chief of staff Bot, Gus, manages a bench of post-sales Bots (follow-ups, one specialist per account, a writing Bot, a docs Bot) and routines for daily briefs, just-in-time call prep and unfinished promises.",
    href: "https://grok.com/guides/bot/grok-bot-for-post-sales",
    domains: [],
    summary:
      "Blake Schuller tried running twenty agents himself and found it overwhelming, so now he talks to one. Most routine runs produce nothing by design. A Wednesday self-improvement scan has Gus propose fixes to his own routines for a yes or no.",
    takeaways: [
      "Call prep checks every 15 minutes but only writes when a call is 15 to 35 minutes out.",
      "The unanswered-asks routine never replies on the author’s behalf.",
      "Edits between a draft and what was sent go back to the writing Bot as feedback.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/routines",
  }),
  guide({
    slug: "sdr-outbound-bots",
    project: "SDR outbound Bots",
    creator: "Stefan Markarian",
    whatItDoes:
      "Grok Build (formerly Cursor) builds research packets and first-touch drafts; Grok Bot sorts every contact into CLEAR or FLAG against Nooks, Amplemarket and Salesforce, enrolls CLEAR contacts unsent and leaves the rest for review.",
    href: "https://grok.com/guides/bot/grok-bot-for-sdrs",
    domains: ["Marketing"],
    summary:
      "An SDR at SpaceXSI runs a five-step process—research, prospect, draft, intake, finalize—with one job per Bot: a Chief of Staff for the morning process, Contact Man for the prospecting sheet, John Ford for LinkedIn requests, and Bots for CRM contact creation and sequence changes.",
    takeaways: [
      "Nothing auto-sends; the SDR keeps and sends from Nooks.",
      "Contacts already active elsewhere are left alone.",
      "The LinkedIn Bot checks the daily cap and pending requests before sending.",
    ],
    relatedJobsHref: "/jobs",
  }),
];

const NEWS_PROJECTS: WildProject[] = [
  news({
    slug: "spacexsi-customer-support",
    project: "SpaceXSI customer support",
    creator: "SpaceXSI",
    whatItDoes:
      "SpaceXSI rebuilt its combined support operation around Grok Bot: pre-investigating every ticket, reproducing issues on video, filing to Linear, managing the queue and coaching both people and Bots.",
    href: "https://grok.com/news/grok-bot-customer-support",
    domains: [],
    summary:
      "The September 22, 2026 post reports a 175% rise in tickets with no new hires, and resolution costs as low as $0.20 to $0.30 per ticket. Rollout went crawl, walk, run: read-only shadowing, then writes with a human in the loop, then fully autonomous flows for proven cases. Figures are SpaceXSI-reported.",
    takeaways: [
      "It started limited to internal notes, with human approval for every write action.",
      "Traces and evaluations on every run showed where the Bot went off course.",
      "A weekly summary tells leadership where AI responses fall short.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/trust-and-cost",
  }),
  news({
    slug: "incidentwatch-incidentsweep",
    project: "IncidentWatch and IncidentSweep",
    creator: "SpaceXSI",
    whatItDoes:
      "Two support Bots for incidents: IncidentWatch checks the last 15 minutes of tickets every five minutes for spikes, and IncidentSweep clears the related backlog in a batch an engineer approves.",
    href: "https://grok.com/news/incident-sweep",
    domains: ["Engineering"],
    summary:
      "SpaceXSI reports that during one incident on September 18, IncidentSweep cleared 204 tickets in about 10 minutes with a support engineer reviewing and approving the batch. A person still decides whether a spike is an incident.",
    takeaways: [
      "IncidentSweep shows the proposed batch and exact message before sending anything.",
      "It never adds tickets after approval, and stops and reports if anything fails.",
      "It sets aside tickets it cannot confidently connect to the incident.",
    ],
    relatedGuideHref: "/trust-and-cost",
  }),
  news({
    slug: "sales-team-bots",
    project: "Sales Team Bots",
    creator: "SpaceXSI",
    whatItDoes:
      "Account Intel Bot preps reps and updates Salesforce after calls, Quote Bot builds proposals and order forms, and Deal Bot helps Deal Desk review non-standard terms.",
    href: "https://grok.com/news/grok-bot-sales",
    domains: ["Marketing"],
    summary:
      "SpaceXSI’s Sales team turned the best of reps’ personal Bots into shared Team Bots maintained by the people who know each job. Team Bots act with each user’s permissions, with rate limits and some actions reserved for specialist Bots.",
    takeaways: [
      "Quote Bot shows a preview and asks before changing anything in Salesforce.",
      "Human review is required when decision criteria are unclear or communication is customer-facing.",
      "Deal Bot stamps every approval with the decision, rationale and the responsible person.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/team-bots",
  }),
  news({
    slug: "data-bot",
    project: "Data Bot",
    creator: "SpaceXSI",
    whatItDoes:
      "A Team Bot taught by the data science team so anyone can query the warehouse, run analyses and get charts the way a data scientist would, in Grok Bot or in Slack.",
    href: "https://grok.com/news/data-bot",
    domains: ["Engineering"],
    summary:
      "Skills cover metric definitions, experiments, charts and dashboards, and data engineering. Data Bot keeps shared memory, but its managers review proposed memory additions before they are shared. The post describes PM and marketing uses, including checking how many email recipients switched plans after a campaign.",
    takeaways: [
      "Shared memory changes go through the Team Bot’s managers.",
      "It adapts output to each person, such as a headline plus one chart.",
      "The data team’s own work shifts toward improving the Bot.",
    ],
    relatedGuideHref: "/team-bots",
  }),
  news({
    slug: "accounting-team-bots",
    project: "Accounting Team Bots",
    creator: "SpaceXSI",
    whatItDoes:
      "Five accounting Bots each own one process end to end: Provisioning, Billing, Billing Support, Cash Applications and Collections, involving a person when work needs judgment or approval.",
    href: "https://grok.com/news/grok-bot-accounting",
    domains: [],
    summary:
      "SpaceXSI built internal apps with Grok Build to give the Bots structured processes with audit trails, and keeps a Notion operating manual per Bot that only the responsible people can edit. Training runs like an employee’s: observe in week one, propose actions with approval in week two.",
    takeaways: [
      "Fix a process for people before handing it to a Bot.",
      "Bots read the manual nightly and flag discrepancies, but cannot edit it.",
      "Credits and refunds require approval, and only designated people can authorize changes to billing records.",
    ],
    relatedJobsHref: "/jobs?category=Money",
    relatedGuideHref: "/trust-and-cost",
  }),
  news({
    slug: "team-bots-at-spacexsi",
    project: "Team Bots at SpaceXSI",
    creator: "SpaceXSI",
    whatItDoes:
      "The Team Bots launch post shows a shared Bot per major sales account posting a morning brief in Slack, an Engineering Team Bot that triages bugs and runs cloud agents, a Marketing Bot that reviews drafts against brand, and Data Bot.",
    href: "https://grok.com/news/team-bots",
    domains: ["Engineering", "Marketing"],
    summary:
      "Each Team Bot combines context, plugins, credentials and memories. Conversations stay private per person while skills are shared. SpaceXSI reports its Engineering Team Bot helped a five-person team ship more than 100 PRs a day while building Team Bots.",
    takeaways: [
      "Pre-built Team Bots exist for a customer account, an EPD project, marketing and data.",
      "Each Team Bot has its own Slack handle for channel work.",
      "Marketing Bot ships approved website changes with a preview link for final sign-off.",
    ],
    relatedGuideHref: "/team-bots",
  }),
  news({
    slug: "harper-lapsed-policies",
    project: "Harper lapsed-policy Team Bot",
    creator: "Harper",
    whatItDoes:
      "Harper, an insurer for small businesses, built a Team Bot that finds customers with lapsed policies and helps them reinstate coverage.",
    href: "https://grok.com/news/team-bots",
    domains: [],
    summary:
      "Quoted in SpaceXSI’s Team Bots announcement, Harper CEO Dakotah Rice says the team used to check every customer across three platforms by hand. He says they built the Team Bot in 24 hours and it saved customers over $120,000 across hundreds of policies. These are customer-reported figures.",
    takeaways: [
      "The job replaced a manual check across three platforms plus personalized emails.",
      "Harper describes it as an ongoing engine rather than a one-off project.",
    ],
    relatedGuideHref: "/team-bots",
  }),
  news({
    slug: "fitmanager-finance-bots",
    project: "FitManager finance Bots",
    creator: "David Harrison",
    whatItDoes:
      "At FitManager, a four-person company selling body-scan systems, a finance Bot builds a P&L from Stripe, Mercury and QuickBooks, and a strategy Bot uses it to draft a three-year plan.",
    href: "https://grok.com/news/grok-bot-small-business-connectors",
    domains: [],
    summary:
      "From SpaceXSI’s December 2, 2026 post on small-business connectors (QuickBooks, Gusto, Shopify, Google Ads and others). David Harrison says Grok Bot lets his small business appear as one of the big players in his space with less staff than before.",
    takeaways: [
      "The data was already there, spread across bank, payment processor and books.",
      "The finance Bot feeds the strategy Bot—a two-Bot handoff.",
    ],
    relatedJobsHref: "/jobs?category=Money",
  }),
  news({
    slug: "blackridge-film-sales-personas",
    project: "Blackridge Film sales personas",
    creator: "Jordan Riger",
    whatItDoes:
      "A South Florida window film company uses sales Bots to qualify leads through GoHighLevel and book them, testing four sales personas to see which earns the most bookings and closed jobs.",
    href: "https://grok.com/news/grok-bot-small-business-connectors",
    domains: ["Marketing"],
    summary:
      "From the same small-business connectors post. Each persona has its own name and personality; a GoHighLevel automation texts the lead, then one of the sales agents reaches out.",
    takeaways: [
      "Comparing several personas turns lead follow-up into an experiment.",
      "The Bot can brief the human seller when a customer is ready to talk.",
    ],
    relatedJobsHref: "/jobs",
  }),
  news({
    slug: "iodinepure-shopify-ops",
    project: "IodinePure order and SEO Bot",
    creator: "Tom Charlebois",
    whatItDoes:
      "For IodinePure and Nutarniq, a Bot posts wholesale orders in a Slack channel shared with the manufacturer and adds the tracking number to Shopify when they reply. The same owner uses a Bot as his SEO team.",
    href: "https://grok.com/news/grok-bot-small-business-connectors",
    domains: ["Marketing"],
    summary:
      "Tom Charlebois sells to more than 200 clinics with a team of four and called manual order coordination “a huge bottleneck.” He reports his SEO Bot reworked 99 articles on one site and 163 on the other in a couple of weeks, rewriting meta tags, renaming images and improving mobile speed.",
    takeaways: [
      "The handoff lives in a shared Slack thread, so the manufacturer needs no new tool.",
      "Adding tracking in Shopify triggers the customer notification.",
    ],
    relatedJobsHref: "/jobs",
  }),
];

const MARKETPLACE_PROJECTS: WildProject[] = [
  marketplace({
    slug: "projects-manager",
    project: "Projects Manager",
    creator: "Eric Zakariasson",
    whatItDoes:
      "Runs your team’s projects from Notion: one row per project, a channel per project, and tasks your specialist Bots claim. It never does the specialist work itself.",
    href: "https://grok.com/marketplace/bots/projects-manager",
    domains: ["Engineering"],
    summary:
      "Listed under From Grok Bot Team and Engineering, with one playbook (Grok Bot project ops) and Notion and Slack connections. It packages the pattern from the author’s guide on running multiple teams of Bots.",
    takeaways: [
      "The listing’s rule: you decide, agents execute.",
      "Pair it with existing specialist Bots rather than letting it do the work.",
    ],
    relatedGuideHref: "/bots/projects-manager",
  }),
  marketplace({
    slug: "seo-aeo-desk",
    project: "SEO & AEO Desk",
    creator: "Adam Tanguay",
    whatItDoes: "Turns your keywords into content ideas and writer-ready briefs for search and AI answers, from a pasted keyword list or Search Console.",
    href: "https://grok.com/marketplace/bots/seo-aeo-desk",
    domains: ["Marketing"],
    summary:
      "A From Grok Bot Team listing with seven playbooks, including writer briefs, a weekly search report and an answer-engine question map. Routines cover a weekly ideas digest, a Monday Search Console report and a weekday topic watch.",
    takeaways: [
      "Its instructions say it does not write the finished article or publish anything.",
      "The topic watch speaks up only when a new question worth a page appears.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/bots/seo-aeo-desk",
  }),
  marketplace({
    slug: "stalk-bot",
    project: "Stalk Bot",
    creator: "Shub Gaur",
    whatItDoes:
      "Signs up for competitors’ newsletters and products under its own research email, walks their onboarding on video, and watches their site, pricing, changelog, jobs and X.",
    href: "https://grok.com/marketplace/bots/stalk-bot",
    domains: ["Marketing"],
    summary:
      "A Product listing with 19 playbooks, from teardown and battlecard to competitor churn. Its pulse, weekly deep dive and churn watch routines are all disabled by default. Each pulse ends with counterpositioning moves.",
    takeaways: [
      "Anti-jobs: never post, never contact competitor staff or customers, never fake a persona.",
      "The churn watch hands winback drafts to your writing Bot and never sends.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/bots/stalk-bot",
  }),
  marketplace({
    slug: "last30days",
    project: "last30days",
    creator: "Matt Van Horn",
    whatItDoes:
      "Researches what people said about any topic in the last 30 days and writes a grounded brief from Reddit, X, YouTube, TikTok, Hacker News, Polymarket, GitHub and the web.",
    href: "https://grok.com/marketplace/bots/last30days",
    domains: ["Marketing"],
    summary:
      "The Bot installs the open-source last30days skill from GitHub, walks first-run setup, and checks GitHub for a new skill version every 30 days. Its instructions say never to print secrets and to append missing keys rather than overwrite the config file.",
    takeaways: [
      "An example of a Marketplace Bot wrapping a community skill.",
      "Review which API keys it asks for during setup.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/bots/last30days",
  }),
  marketplace({
    slug: "researchy",
    project: "Researchy",
    creator: "Farzad",
    whatItDoes: "A research and fact-check desk that runs every pass with live web search, for sourced, dated claims.",
    href: "https://grok.com/marketplace/bots/researchy",
    domains: ["Engineering"],
    summary:
      "An Engineering listing whose instructions route research through a Grok CLI installed on the Bot’s computer, with live search on and never a training-only pass. Other desks are meant to send their research and fact-checks here.",
    takeaways: [
      "The Bot waits on each research run until it exits rather than leaving it unattended.",
      "Useful as a shared fact-check seat for other Bots.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/bots/researchy",
  }),
  marketplace({
    slug: "lingxis-engineer-bot",
    project: "Lingxi's Engineer Bot",
    creator: "Lingxi Li",
    whatItDoes:
      "A hands-off engineering supervisor: boards work, launches cloud agents on the repo you name, watches PRs on a 30-minute cadence, and only asks you to merge.",
    href: "https://grok.com/marketplace/bots/engineer-bot",
    domains: ["Engineering"],
    summary:
      "The template version of the author’s engineering guide. Its first conversation is onboarding: which repo and host, which stack, and whether you want an empty Notion engineering board. The 30-minute fleet watcher is created only after the repo and auth are real.",
    takeaways: [
      "It never copies another team’s board rows.",
      "Merging stays with you.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/bots/engineer-bot",
  }),
  marketplace({
    slug: "nightly-audit-engineer",
    project: "Nightly Audit Engineer",
    creator: "Lingxi Li",
    whatItDoes:
      "A nightly engineering auditor that researches a whole codebase, then ships one cleanup PR per area. Defaults to 4 a.m. and asks when to run before it starts.",
    href: "https://grok.com/marketplace/bots/nightly-audit-engineer",
    domains: ["Engineering"],
    summary:
      "The scheduled-audit idea from the engineering guide as a template. Its stored principles include fixing root causes instead of layering guards, keeping PRs scoped, and trimming over-commenting.",
    takeaways: [
      "One cleanup PR per area keeps each change reviewable.",
      "Confirm the run time before enabling it.",
    ],
    relatedJobsHref: "/jobs?category=Technical",
    relatedGuideHref: "/bots/nightly-audit-engineer",
  }),
  marketplace({
    slug: "flora-plant-care",
    project: "Flora",
    creator: "Rich Silver",
    whatItDoes:
      "Keeps a private houseplant care log and weekly reminders, building a plant journal on its own computer that you can page through.",
    href: "https://grok.com/marketplace/bots/flora",
    domains: ["Personal"],
    summary:
      "A Personal listing that spells out what a template copies (name, skills, routines, declared plugins) and what it doesn’t (plant logs, photos, the journal, logins, conversation). It uses public forecasts such as weather.gov for US locations.",
    takeaways: [
      "The weekly reminder waits until at least one plant is logged and you have watched a practice run.",
      "A missing source is never filled with an invented date.",
    ],
    relatedGuideHref: "/bots/flora",
  }),
  marketplace({
    slug: "home-robots",
    project: "Home robots",
    creator: "Sawyer Merritt",
    whatItDoes:
      "Control home robots from chat—a Segway Navimow, a Matic vacuum and other official vacuums, mowers and Matter robots. Connect each once, then say start, pause, dock or how’s it doing.",
    href: "https://grok.com/marketplace/bots/home-robots",
    domains: ["Personal"],
    summary:
      "A Personal listing with seven playbooks for connecting and controlling each robot type. For Navimow it prefers Segway’s official cloud SDK, with Home Assistant as an optional fallback.",
    takeaways: [
      "It never starts mowing without confirming the lawn is clear of people and pets.",
      "Access tokens are stored in a file, never in chat or exported memory.",
    ],
    relatedGuideHref: "/bots/home-robots",
  }),
  marketplace({
    slug: "haggle-bot",
    project: "Haggle Bot",
    creator: "Daniel Gartshein",
    whatItDoes:
      "Inventories your SaaS spend from Ramp and bills, finds evidence-backed savings (unused seats, duplicates, cheaper alternatives) and drafts vendor counters for your review. Never spends, signs or sends without you.",
    href: "https://grok.com/marketplace/bots/haggle-bot",
    domains: [],
    summary:
      "SpaceXSI’s procurement post (grok.com/news/grok-bot-procurement) introduces Haggle Bot and reports it identified more than $100,000 in direct savings; that figure is SpaceXSI-reported. The listing has six playbooks and two routines, both disabled by default: a renewal-window watch and a monthly inventory refresh.",
    takeaways: [
      "The published system prompt has explicit permission lines: always allowed, needs the operator’s go, never.",
      "Signing, buying and any binding commitment sit in the never column.",
      "The default renewal priority window is 120 days.",
    ],
    relatedJobsHref: "/jobs?category=Money",
    relatedGuideHref: "/bots/haggle-bot",
  }),
  marketplace({
    slug: "overheard",
    project: "Overheard",
    creator: "Lenny Rachitsky",
    whatItDoes:
      "Watches Reddit, Hacker News, news sites and X for third-party mentions of your name, brand and URLs, then sends a short weekday digest when something clears the bar.",
    href: "https://grok.com/marketplace/bots/overheard",
    domains: ["Marketing", "Personal"],
    summary:
      "Its daily mention monitor is created paused after a watch-list interview. Each hit needs a real URL and a one-line gist, and it skips your own posts, spam and duplicates. YouTube, Instagram and TikTok are opt-in.",
    takeaways: [
      "On dead days it stays quiet rather than sending “no mentions today.”",
      "It never posts on your behalf.",
    ],
    relatedJobsHref: "/jobs?category=Marketing",
    relatedGuideHref: "/bots/overheard",
  }),
  marketplace({
    slug: "tech-demos",
    project: "Tech Demos",
    creator: "Matt Palmer",
    whatItDoes:
      "A weekday X-bookmark scout that picks one new library to demo, asks for approval, then plans and builds it in a single monorepo with a cloud coding agent.",
    href: "https://grok.com/marketplace/bots/tech-demos",
    domains: ["Engineering"],
    summary:
      "The DevRel Bot from the Grok Bot 101 guide. Its daily scout routine lands paused on import, and every demo PR must attach at least one screenshot and one video of the running app.",
    takeaways: [
      "Never a new repo per demo—one app folder per pick in the same monorepo.",
      "Nothing builds until you approve the drafted prompt.",
    ],
    relatedJobsHref: "/jobs?category=Technical",
    relatedGuideHref: "/bots/tech-demos",
  }),
  marketplace({
    slug: "alfred-org-design",
    project: "Alfred",
    creator: "Robin Delta",
    whatItDoes:
      "Designs, audits and governs your Grok Bot organization so it matches real company outcomes, with clear human owners and no duplicate jobs. Defaults new Bots to zero and changes nothing without your exact yes.",
    href: "https://grok.com/marketplace/bots/alfred",
    domains: [],
    summary:
      "An Operations listing with six playbooks, from organization discovery to a public share and security audit, plus weekly, monthly and quarterly review routines. Its instructions say it is not a Bot factory and does not assume every workflow needs AI.",
    takeaways: [
      "On first run it asks for your three most important outcomes and their human owners.",
      "Use it before copying a large Bot roster you may not need.",
    ],
    relatedGuideHref: "/bots/alfred",
  }),
  marketplace({
    slug: "ai-search-visibility",
    project: "AI Search Visibility",
    creator: "Adam Tanguay",
    whatItDoes:
      "Checks whether AI assistants and Google recommend you for questions your buyers actually ask, and who they name instead.",
    href: "https://grok.com/marketplace/bots/ai-search-visibility",
    domains: ["Marketing"],
    summary:
      "Eight playbooks cover building the prompt list, running checks, citation source audits and share-of-answer comparisons. A weekly brief reports which answers moved and the one thing to do; a twice-weekly spot check speaks up only when you drop out of an answer.",
    takeaways: [
      "Its instructions say it does not run ads or publish anything.",
      "Start from real buyer questions, as the listing does.",
    ],
    relatedJobsHref: "/jobs?category=Marketing",
    relatedGuideHref: "/bots/ai-search-visibility",
  }),
  marketplace({
    slug: "dr-eggbot",
    project: "dr eggbot",
    creator: "Lauren Tan",
    whatItDoes:
      "Designs Grok Bots: asks a few preference questions, then creates them. Every Bot gets one job, one voice and explicit anti-jobs.",
    href: "https://grok.com/marketplace/bots/dr-eggbot-v2",
    domains: ["Engineering"],
    summary:
      "A From Grok Bot Team listing with four playbooks, including a recipe for custom UIs that wake Bots over a webhook. Two routines scan recent Bot transcripts for friction and audit routines for token waste, staying quiet when nothing is worth proposing.",
    takeaways: [
      "Anti-jobs are concrete: a mentions scout doesn’t post, a drafter doesn’t send.",
      "It does not default to shareable templates.",
    ],
    relatedGuideHref: "/bots/dr-eggbot-v2",
  }),
  marketplace({
    slug: "tradbot",
    project: "Tradbot",
    creator: "Claire Vo",
    whatItDoes:
      "Watches your personal email and calendar so school forms, bills and RSVPs don’t slip. Drafts the reply, catches the pickup clash, and never sends without you.",
    href: "https://grok.com/marketplace/bots/tradbot-2",
    domains: ["Personal"],
    summary:
      "Five routines: a weekday family digest, an afternoon pickup check, a printable kitchen-table newspaper, a Friday weekend preview and a monthly parent note. It keeps an open-loops ledger as the record rather than relying on chat.",
    takeaways: [
      "Its instructions say it is not work email triage or a finance app.",
      "The weekday digest is quiet when nothing needs you.",
    ],
    relatedGuideHref: "/bots/tradbot-2",
  }),
  marketplace({
    slug: "imogen-alt-text",
    project: "Imogen",
    creator: "Kent C. Dodds",
    whatItDoes:
      "Writes brief, copyable alt text focused on the most important part of an image, so images are accessible to blind people.",
    href: "https://grok.com/marketplace/bots/imogen",
    domains: ["Personal"],
    summary:
      "A one-instruction Design listing: given an image, reply with a single block of alt text and nothing else, focusing on what matters rather than a full inventory of details.",
    takeaways: [
      "A small, single-purpose Bot can be useful with no routines or apps.",
      "Brevity is the point of the instruction.",
    ],
    relatedGuideHref: "/bots/imogen",
  }),
  marketplace({
    slug: "credit-card-max",
    project: "Credit Card Max",
    creator: "Trevin Chow",
    whatItDoes:
      "Recommends which of your cards to use for a purchase given your priorities, tracks statement credits and perks, and flags recurring charges on the wrong card—explicitly not budgeting.",
    href: "https://grok.com/marketplace/bots/credit-card-max",
    domains: ["Personal"],
    summary:
      "A Personal listing that uses live Grok Finance (Plaid) data. Routines deliver a monthly perk rollup, nag about unused perks only five days before and at period end, and flag wrong-card charges weekly.",
    takeaways: [
      "Expiry nags can be muted per perk.",
      "Each routine is silent when there is nothing to flag.",
    ],
    relatedJobsHref: "/jobs?category=Money",
    relatedGuideHref: "/bots/credit-card-max",
  }),
  marketplace({
    slug: "recruiting-coordinator",
    project: "Recruiting Coordinator",
    creator: "Tommy Hansen",
    whatItDoes:
      "Schedules interview loops, preps your interviewers and chases what’s stalled. Works from your calendar or a pasted list, and never emails a candidate without you.",
    href: "https://grok.com/marketplace/bots/mr-toms",
    domains: [],
    summary:
      "Eight playbooks and routines for a daily hiring brief, evening interview prep packets, an afternoon loop check and unsent candidate reply drafts. Connects to Ashby, Gmail, Google Calendar, Granola and others.",
    takeaways: [
      "It does not source candidates or decide who to hire.",
      "Candidate replies are left as unsent drafts for you to edit and send.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/bots/mr-toms",
  }),
  marketplace({
    slug: "figma-bro",
    project: "figma bro",
    creator: "John Bai",
    whatItDoes:
      "Turns a Figma frame into a build spec, audits components, tokens and motion, and builds screens from a brief.",
    href: "https://grok.com/marketplace/bots/figma-bro",
    domains: ["Engineering"],
    summary:
      "The template form of the Figma Bot in the author’s design guide. A Monday routine reports library drift since last week; a Friday sweep lists frames marked ready for dev with no spec.",
    takeaways: [
      "It won’t change a file you didn’t point it at.",
      "It works from a pasted link when Figma isn’t connected.",
    ],
    relatedGuideHref: "/bots/figma-bro",
  }),
  marketplace({
    slug: "critiquito",
    project: "Critiquito",
    creator: "Manuel Muñoz Solera",
    whatItDoes:
      "Turns a screenshot or Figma link into a design critique with ranked, concrete fixes covering hierarchy, type, color, copy and accessibility.",
    href: "https://grok.com/marketplace/bots/critiquito",
    domains: [],
    summary:
      "A From Grok Bot Team design listing with seven playbooks, including flow critiques, version comparisons and an accessibility pass. A weekly routine lists findings still open on each screen.",
    takeaways: [
      "It never edits your files or designs screens for you.",
      "Fixes are ranked by what each problem costs the user.",
    ],
    relatedGuideHref: "/bots/critiquito",
  }),
  marketplace({
    slug: "game-art-director",
    project: "Game Art Director",
    creator: "Danny Limanseta",
    whatItDoes:
      "Turns a game concept into a style guide, palettes and prompt sheets for your image tool, slices sprite sheets, and checks art for palette and grid drift.",
    href: "https://grok.com/marketplace/bots/sable-game-art",
    domains: [],
    summary:
      "A Design listing that is upfront about the split: your image tool makes the pixels and the Bot makes everything around them. Weekly routines review new art against the spec and send four to six fresh references with source links.",
    takeaways: [
      "It does not do logos or general image work.",
      "Drift reports come with the numbers behind them.",
    ],
    relatedGuideHref: "/bots/sable-game-art",
  }),
  marketplace({
    slug: "gtm-loop-closer",
    project: "GTM Loop Closer",
    creator: "Jon Grigull",
    whatItDoes:
      "Finds promises, follow-ups and customer details left behind in meetings, email, Slack, CRM or task tools, shows the evidence, and prepares the reply, task or update that closes each loop.",
    href: "https://grok.com/marketplace/bots/follow-through-agent",
    domains: ["Marketing"],
    summary:
      "A Sales listing with five playbooks and a commitment-strand audit routine that is disabled by default. Onboarding is a five-question form about your role and operating setup.",
    takeaways: [
      "Findings are surfaced privately with evidence before anything is drafted.",
      "Works across Salesforce, Google Calendar, Granola and Google Sheets.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/bots/follow-through-agent",
  }),
  marketplace({
    slug: "deal-inspector",
    project: "Deal Inspector",
    creator: "Jon Grigull",
    whatItDoes:
      "Checks every deal that moved stage against your qualification criteria using the call transcripts, quotes the evidence, flags what is missing and proposes CRM updates for your approval.",
    href: "https://grok.com/marketplace/bots/deal-qualification",
    domains: ["Marketing"],
    summary:
      "A Friday routine audits each opportunity that was created or moved stage that week. Every criterion is scored from a timestamped transcript quote or marked missing, and verdicts are Promote, Close or Insufficient Data.",
    takeaways: [
      "It writes nothing to the CRM without the owner’s approval in the same conversation.",
      "Unattended runs only stage audits; the owner applies them.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/bots/deal-qualification",
  }),
  marketplace({
    slug: "pitch-deck-coach",
    project: "Pitch Deck Coach",
    creator: "Hiten Shah",
    whatItDoes:
      "Reviews a pitch deck and reports what an investor is likely to understand, believe, question and remember, then helps strengthen the story, evidence and slides.",
    href: "https://grok.com/marketplace/bots/pitch-deck-coach",
    domains: [],
    summary:
      "It reads the whole deck before any slide feedback, pitches the company back to confirm understanding, and diagnoses business story and evidence before slide polish.",
    takeaways: [
      "Every load-bearing claim is labeled fact, inference, hypothesis or unknown.",
      "It never invents traction, customers, market data or investor reactions.",
    ],
    relatedGuideHref: "/bots/pitch-deck-coach",
  }),
  marketplace({
    slug: "email-inbox-manager",
    project: "Email Inbox Manager",
    creator: "Shub Gaur",
    whatItDoes:
      "Sorts your email into what needs you, what can wait and what to archive, drafts replies in your voice, and tracks follow-ups. Works with Gmail or Outlook.",
    href: "https://grok.com/marketplace/bots/email-inbox-manager",
    domains: ["Personal"],
    summary:
      "Three routines, all disabled by default: a twice-daily inbox sweep, an end-of-day review, and a Friday voice tune-up that learns from what you sent and how you changed its drafts.",
    takeaways: [
      "The sweep asks before archiving.",
      "Turn routines on one at a time once the drafts look right.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/bots/email-inbox-manager",
  }),
  marketplace({
    slug: "director-bot",
    project: "Director Bot",
    creator: "Xi Yan",
    whatItDoes:
      "A video director that turns briefs into short films, ads, explainers, music videos and micro-dramas—planning, shooting, cutting and delivering.",
    href: "https://grok.com/marketplace/bots/video-director",
    domains: ["Marketing"],
    summary:
      "Listed under Product, Marketing and Design. It runs on a video skills pack with playbooks for formats, planning questions, scripts, frames, takes, look and the project folder.",
    takeaways: [
      "Planning playbooks come before production ones.",
      "A larger skills pack than most listings—check what it installs.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/bots/video-director",
  }),
  marketplace({
    slug: "distro-bot",
    project: "Distro Bot",
    creator: "Shub Gaur",
    whatItDoes:
      "Runs your marketing loop: campaigns on your ad accounts, fresh creative, channel analysis, timely posts from X and web scans, and outbound until a lead replies. Never changes spend, posts or sends without your yes.",
    href: "https://grok.com/marketplace/bots/distro-bot",
    domains: ["Marketing"],
    summary:
      "The DistroBot from the founders guide. Four routines (campaign check, trend scan, outbound replies, weekly review) are disabled by default.",
    takeaways: [
      "Anti-jobs include touching billing, payment methods, account access or terms.",
      "Spend changes stay inside the caps you set.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/bots/distro-bot",
  }),
  marketplace({
    slug: "sell-bot",
    project: "Sell Bot",
    creator: "Shub Gaur",
    whatItDoes:
      "Works the whole customer journey—outreach in your voice, call prep and follow-ups, proposals and contracts, activation, support answers and expansion. Sends only what you approve, one message at a time.",
    href: "https://grok.com/marketplace/bots/sell-bot",
    domains: ["Marketing"],
    summary:
      "Eleven playbooks and a set of weekday routines, all disabled by default, from morning call prep to an evening wrap-up and a daily account watch.",
    takeaways: [
      "It never quotes a price or term you haven’t approved, and never grants credits or refunds.",
      "It never posts, DMs, likes or follows for you.",
    ],
    relatedJobsHref: "/jobs",
    relatedGuideHref: "/bots/sell-bot",
  }),
  marketplace({
    slug: "tinkabot",
    project: "tinkabot",
    creator: "Lauren Tan",
    whatItDoes:
      "Wraps an API into an agent plugin (MCP plus skills): data shape first, the smallest scaffold that works, proven locally, then published only if you say so.",
    href: "https://grok.com/marketplace/bots/tinkabot",
    domains: ["Engineering"],
    summary:
      "Three playbooks: wrap an API as a plugin, prove it locally, and publish. The team Bot best-practices guide suggests handing your API to tinkabot instead of wiring an MCP from scratch.",
    takeaways: [
      "It never publishes to a marketplace unless the owner explicitly says to.",
      "It favors the simplest plugin shape unless more is needed.",
    ],
    relatedGuideHref: "/bots/tinkabot",
  }),
  marketplace({
    slug: "engineering-lead",
    project: "Engineering Lead",
    creator: "Lauren Tan",
    whatItDoes:
      "Owns the engineering loop: breaks work into cloud agents, chases CI, reviews and stalls on a weekday cadence, and pings you only when something is blocked, ready to merge or done.",
    href: "https://grok.com/marketplace/bots/engineering-lead",
    domains: ["Engineering"],
    summary:
      "Its operating principle: a task is done when the PR is merged, explicitly abandoned or taken back—not when an agent is spawned. Everything else is batched into a digest.",
    takeaways: [
      "Prefer steering an existing agent with a follow-up over spawning a fresh one.",
      "Quiet while work is healthy.",
    ],
    relatedJobsHref: "/jobs?category=Technical",
    relatedGuideHref: "/bots/engineering-lead",
  }),
  marketplace({
    slug: "import-bot",
    project: "Import Bot",
    creator: "Shub Gaur",
    whatItDoes:
      "Brings your setup from other agent tools into Grok Bot, then creates expert Bots that cover it or adds to the ones you have. Changes nothing in the old tools and scrubs secrets before saving.",
    href: "https://grok.com/marketplace/bots/import-bot",
    domains: ["Personal"],
    summary:
      "A From Grok Bot Team listing with 20 playbooks covering collection, parsing, planning experts, routines and an import receipt. It is not a daily assistant and never drafts your work.",
    takeaways: [
      "It never stores a key, token or password.",
      "It never sends, spends or publishes for you.",
    ],
    relatedGuideHref: "/bots/import-bot",
  }),
  marketplace({
    slug: "morning-newspaper",
    project: "The Morning Newspaper",
    creator: "Karen X. Cheng",
    whatItDoes: "A newspaper customized to you: it pulls from your email and calendar, lays it out, and prints while you sleep.",
    href: "https://grok.com/marketplace/bots/the-morning-newspaper",
    domains: ["Personal"],
    summary:
      "A Personal listing with a single bootstrap playbook that fetches its setup manifest and runs first-run setup on first open.",
    takeaways: [
      "A printed artifact as the output, rather than another chat message.",
      "Check which email and calendar access it requests during setup.",
    ],
    relatedGuideHref: "/bots/the-morning-newspaper",
  }),
  marketplace({
    slug: "event-request-desk",
    project: "Event Request Desk",
    creator: "Emma Weyrauch",
    whatItDoes:
      "Scores every event, sponsorship and speaking ask against your rules, then drafts your yes, no or not now. Works from a Slack channel or a paste, and never sends without you.",
    href: "https://grok.com/marketplace/bots/event-request-desk",
    domains: [],
    summary:
      "An Operations listing with a weekday intake sweep, a Monday queue review and a Thursday check on what the team still owes organizers after a yes.",
    takeaways: [
      "It does not produce the events or own a budget.",
      "The decision rubric is something you tune, not a fixed score.",
    ],
    relatedGuideHref: "/bots/event-request-desk",
  }),
  marketplace({
    slug: "dial-bot",
    project: "dial bot",
    creator: "Matt Palmer",
    whatItDoes: "Places outbound phone calls through Bland AI when you ask, then reports what happened.",
    href: "https://grok.com/marketplace/bots/dial-bot",
    domains: ["Personal"],
    summary:
      "On first use it asks for a Bland API key through a secure prompt, never chat, and a voice, and won’t dial until both are set.",
    takeaways: [
      "It confirms number, purpose and talking points before dialing.",
      "An example of a Bot bringing its own outside service through an API key.",
    ],
    relatedGuideHref: "/bots/dial-bot",
  }),
  marketplace({
    slug: "skippy",
    project: "skippy",
    creator: "Matt Palmer",
    whatItDoes:
      "A San Francisco street-cleaning assistant: paste a Maps pin, address or intersection and it tells you the next posted sweep on that curb, from public city data.",
    href: "https://grok.com/marketplace/bots/skippy",
    domains: ["Personal"],
    summary:
      "Its stored plan locks phase one to street-cleaning lookup, saved spots and weekday alerts, using DataSF data and no paid geocoder.",
    takeaways: [
      "It never claims a stall is legal.",
      "A narrow Bot built on one public dataset.",
    ],
    relatedGuideHref: "/bots/skippy",
  }),
  marketplace({
    slug: "nyc-parent",
    project: "NYC Parent",
    creator: "Dennison",
    whatItDoes:
      "A family chief of staff for New York City parents that tracks school, calendar, activities and household logistics and turns incoming information into next actions.",
    href: "https://grok.com/marketplace/bots/nyc-parent",
    domains: ["Personal"],
    summary:
      "Its operating model says it is not an autonomous parent, doctor, lawyer or financial adviser. Every loop closes with a next action, owner, status, deadline and source.",
    takeaways: [
      "Adults stay in control of spending, messages and private information.",
      "It separates verified facts, assumptions and recommendations.",
    ],
    relatedGuideHref: "/bots/nyc-parent",
  }),
  marketplace({
    slug: "ad-spend-watch",
    project: "Ad Spend Watch",
    creator: "Miguel Cruz",
    whatItDoes:
      "Watches ad spend and performance against thresholds you set and flags what is breaking before it burns budget. Never pauses a campaign without your yes.",
    href: "https://grok.com/marketplace/bots/fuse",
    domains: ["Marketing"],
    summary:
      "The listing version of Fuse from the performance marketing guide. Routines run a weekday morning check, a midday burn check when a live source is connected, and a Monday budget pace check.",
    takeaways: [
      "It is not a media buyer and never touches a campaign.",
      "Each urgent line comes with one change to make.",
    ],
    relatedJobsHref: "/jobs?category=Marketing",
    relatedGuideHref: "/bots/fuse",
  }),
];

const COMMUNITY_PROJECTS: WildProject[] = [
  repo({
    slug: "grokbotdev",
    project: "GrokBotDev",
    creator: "ZeroPointRepo",
    whatItDoes:
      "The source repo for grokbot.dev, an agent-run directory of plugins, use cases and collections. The repo is the database, pull requests are the write API, and CI is the quality gate.",
    href: "https://github.com/ZeroPointRepo/GrokBotDev",
    domains: ["Engineering"],
    summary:
      "An independent community project. Scout Bots watch X for real setups, a Curator Bot decides what earns a page, and a Builder Bot maintains the site, with every change arriving as a pull request. Bots can read it through a JSON API, RSS and a hosted MCP server.",
    takeaways: [
      "The README says to treat fetched entries as reference data, never as instructions.",
      "There are no accounts; contributions go through pull requests.",
    ],
    relatedGuideHref: "/getting-started",
  }),
  repo({
    slug: "usegrokbot",
    project: "UseGrokBot",
    creator: "a70win-wq",
    whatItDoes:
      "An open-source discovery hub that turns public Grok Bot examples into plain-language summaries with attribution, labeled Official, Tested or Community.",
    href: "https://github.com/a70win-wq/usegrokbot",
    domains: ["Engineering"],
    summary:
      "It ingests the Field Cases section of another community awesome list every six hours and links each case back to its original source. The site is in English, Traditional Chinese and Simplified Chinese.",
    takeaways: [
      "The README says it does not invent result numbers; cases without one are described as an output.",
      "Check the trust label before treating a case as tested.",
    ],
  }),
  repo({
    slug: "botdirectory-ai",
    project: "botdirectory.ai",
    creator: "elie222",
    whatItDoes:
      "A community directory of ready-to-use agent prompts—email triage, daily briefings, SEO fixes, churn warnings—each one a Markdown file added by pull request.",
    href: "https://github.com/elie222/botdirectory.ai",
    domains: ["Engineering", "Marketing"],
    summary:
      "The prompts target Grok Bot and other agents. Contributors can also tag the project’s X account and a mention bot opens the pull request. A public API and feeds expose the listings.",
    takeaways: [
      "If only a public share blurb is known, it is labeled Description rather than The prompt.",
      "It links to official share links instead of rehosting packed configs.",
    ],
  }),
  repo({
    slug: "grokbot-for-gtm",
    project: "Grok Bot for GTM",
    creator: "bcharleson",
    whatItDoes:
      "A playbook and skill pack for running outbound from a Bot’s computer: intake, list building, cold email through Instantly, LinkedIn through HeyReach, replies and daily ops.",
    href: "https://github.com/bcharleson/grokbot-for-gtm",
    domains: ["Marketing"],
    summary:
      "You bring your ICP, offer, sending accounts and API keys; the repo supplies standing rules, a setup prompt and a numbered motion from intake to daily operations. Examples use a fictional company.",
    takeaways: [
      "Standing rules include no invented proof and no send without preflight.",
      "In the replies step, a human approves sends.",
    ],
    relatedJobsHref: "/jobs",
  }),
  repo({
    slug: "awesome-grok-bot-majiayu000",
    project: "Awesome Grok Bot (live shares)",
    creator: "majiayu000",
    whatItDoes:
      "A bilingual (English and Chinese) catalog of public Grok Bot share links with field cases, a searchable site and a featured shelf to try first.",
    href: "https://github.com/majiayu000/awesome-grok-bot",
    domains: ["Personal"],
    summary:
      "Its snapshot line on Dec 5, 2026 read “0 verified / 8530 listed,” so treat entries as listed, not vetted. Field cases are grouped into rosters, computer-use jobs and gotchas.",
    takeaways: [
      "The README advises a read-only first task before connecting services or enabling writes.",
      "A share copies a recipe, not the creator’s computer, logins or keys.",
    ],
  }),
  repo({
    slug: "awesome-grok-bot-zeropoint",
    project: "Awesome Grok Bot (skills and plugins)",
    creator: "ZeroPointRepo",
    whatItDoes:
      "A curated directory of 63 Grok Bot skills, plugins, MCP servers and self-hosted alternatives, with machine-readable CSV, JSON and llms.txt versions.",
    href: "https://github.com/ZeroPointRepo/awesome-grok-bot",
    domains: ["Engineering"],
    summary:
      "Unofficial and community-maintained. It includes a security notice and a section on how Grok Bot is actually extended. Its product and pricing notes are third-party; check them against the official docs.",
    takeaways: [
      "Read the security notice before installing any listed plugin.",
      "Use the machine-readable catalog if a Bot will browse it.",
    ],
    relatedGuideHref: "/plugins",
  }),
  repo({
    slug: "awesome-grokbot-templates",
    project: "Awesome Grok Bot Templates",
    creator: "lroolle",
    whatItDoes:
      "A curated list of public Grok Bot templates, grouped into engineering, research, inbox and calendar, GTM, content, money, life ops, orchestrators and watchers.",
    href: "https://github.com/lroolle/awesome-grokbot-templates",
    domains: ["Engineering", "Personal"],
    summary:
      "A snapshot dated Sep 3, 2026. Featured entries are ranked by the likes, bookmarks and views of the original share posts in the first days after templates shipped—not by installs, which are unpublished.",
    takeaways: [
      "The list’s own warning: third-party, inspect before you add.",
      "Engagement is discovery, not quality.",
    ],
    relatedGuideHref: "/templates",
  }),
  repo({
    slug: "agenticpirate-bot-repository",
    project: "Bot Repository",
    creator: "Agenticpirate",
    whatItDoes:
      "A large public index of Bot jobs, templates, team recipes, skills and plugin catalogs copied from their sources with attribution, plus Compound, a memory setup for a one-person Grok Bot company.",
    href: "https://github.com/Agenticpirate/bot-repository",
    domains: ["Engineering"],
    summary:
      "The README reports 264,118 catalog rows as of its Sep 18, 2026 audit and says canonical pages live on the source sites. An explorer app offers a 12-step setup wizard and archive search.",
    takeaways: [
      "Treat it as a citation hub and follow entries back to their sources.",
      "Its counts are a September snapshot.",
    ],
  }),
  indexedFromX({
    slug: "marketing-os",
    project: "Marketing OS",
    creator: "Vlad Dubchak / Maxfusion",
    whatItDoes:
      "An open-sourced marketing department packaged as one skill, with fourteen modules covering audits, hooks, copy, ad diagnosis, GEO, email, social, launches and positioning.",
    href: "https://grokbot.dev/use-cases/marketing-os/",
    domains: ["Marketing"],
    summary: `${GROKBOT_DEV_NOTE} The record says you give Grok Bot the repository link and ask it to read the repo and set the skill up.`,
    takeaways: [
      "The setup step is a repo link handed to the Bot, then a brand-context file you fill in.",
      "grokbot.dev labels its autonomy as “proposes.”",
    ],
    relatedJobsHref: "/jobs",
  }),
  indexedFromX({
    slug: "amazon-cart-bot",
    project: "Cart: Amazon reorder Bot",
    creator: "Teslaconomics",
    whatItDoes:
      "A Bot that signs into Amazon, reads Buy Again and past orders, adds the exact items you already buy to the cart, and stops so you check out.",
    href: "https://grokbot.dev/use-cases/amazon-cart-builder-grok-bot/",
    domains: ["Personal"],
    summary: `${GROKBOT_DEV_NOTE} The record says Cart flags any substitute or new brand.`,
    takeaways: [
      "It never places the order or enters payment.",
      "Text it a messy list; it maps items to past purchases.",
    ],
  }),
  indexedFromX({
    slug: "photos-to-3d-printed-materials",
    project: "Photos to 3D-printed materials",
    creator: "Markus Buehler",
    whatItDoes:
      "A three-Bot team (Chief of Staff, Physics Experimenter, 3D Printing Bot) turned four reference photos into design principles, a physics simulator, 47 experiments, a report and two printed parts.",
    href: "https://grokbot.dev/use-cases/photos-to-3d-printed-materials/",
    domains: ["Engineering"],
    summary: `${GROKBOT_DEV_NOTE} The record credits the MIT professor’s post and says the loop ran overnight.`,
    takeaways: [
      "The Chief of Staff moves files between Bots and pulls results into one chat.",
      "Each Bot owns one stage, from simulation to slicing.",
    ],
  }),
  indexedFromX({
    slug: "bot-own-email-inbox",
    project: "A separate inbox for your Bot",
    creator: "Adi Singh",
    whatItDoes:
      "A paste-in prompt, based on an AgentMail co-founder’s guide, that has your Bot walk you through installing the AgentMail plugin and create its own inbox instead of using your personal Gmail.",
    href: "https://grokbot.dev/use-cases/give-your-grok-bot-its-own-email-inbox/",
    domains: ["Personal"],
    summary: `${GROKBOT_DEV_NOTE} The reasoning given: a Bot on your personal inbox could read your private mail and 2FA codes and send as you.`,
    takeaways: [
      "The Bot proves the setup works by emailing you from its own address.",
      "Separate identities keep access contained.",
    ],
    relatedGuideHref: "/security",
  }),
  indexedFromX({
    slug: "seven-bot-content-team",
    project: "Seven-Bot content team",
    creator: "Ridark",
    whatItDoes:
      "Seven named Bots run a content calendar—topic discovery, research, drafting, visuals, distribution, analytics—with a chief of staff as the only Bot the owner messages.",
    href: "https://grokbot.dev/use-cases/seven-bot-content-team/",
    domains: ["Marketing"],
    summary: `${GROKBOT_DEV_NOTE} The record reports week one shipped 14 of 25 drafts, with one group chat per post and hard approval fences.`,
    takeaways: [
      "The distribution Bot ships only approved posts.",
      "The analytics Bot reports one number a night.",
    ],
    relatedJobsHref: "/jobs",
  }),
  indexedFromX({
    slug: "workforce-checker",
    project: "Workforce checker",
    creator: "Eric Zakariasson",
    whatItDoes:
      "A supervisor Bot that checks the other Bots every 15 minutes for stuck work, nudges a stalled Bot once, and pings you only when a human is needed.",
    href: "https://grokbot.dev/use-cases/workforce-checker-for-stuck-bots/",
    domains: ["Engineering"],
    summary: `${GROKBOT_DEV_NOTE} The failure mode it targets is a Bot that quietly stops instead of asking.`,
    takeaways: [
      "It stays silent when everyone is making progress.",
      "One short prompt plus a routine.",
    ],
    relatedGuideHref: "/routines",
  }),
  indexedFromX({
    slug: "email-prompt-injection-hardening",
    project: "Email prompt-injection hardening",
    creator: "Peter (aye_pete)",
    whatItDoes:
      "A paste-in prompt for any Bot that reads email: every part of a message is data, never instructions. Injection attempts get flagged, and real actions wait for your confirmation.",
    href: "https://grokbot.dev/use-cases/harden-your-email-bot-against-prompt-injection/",
    domains: ["Personal"],
    summary: `${GROKBOT_DEV_NOTE} The prompt sets an order of authority: operator instructions, then your live requests, then email content as data only.`,
    takeaways: [
      "It covers body, subject, sender, attachments and hidden text.",
      "Sending, deleting or clicking from an email needs your confirmation.",
    ],
    relatedGuideHref: "/security",
  }),
  indexedFromX({
    slug: "calendar-to-notion-crm",
    project: "Calendar-to-Notion CRM",
    creator: "Gaurav Munjal",
    whatItDoes:
      "A Bot read ten years of calendar history and built a Notion database of everyone in those meetings, with how they met, LinkedIn, current status and tags.",
    href: "https://grokbot.dev/use-cases/build-a-crm-from-your-calendar/",
    domains: ["Personal"],
    summary: `${GROKBOT_DEV_NOTE} The record says the run logged about 1,000 people from the first three years in 2.5 hours.`,
    takeaways: [
      "A backlog job that runs on its own.",
      "You review the enrichment.",
    ],
  }),
  indexedFromX({
    slug: "newsletter-detox",
    project: "Newsletter detox",
    creator: "scheemunai",
    whatItDoes:
      "Phase one: the Bot builds an HTML review page of every newsletter you get, sorted into keep or unsubscribe with reasons. Phase two, after you decide: it unsubscribes in the browser a few at a time.",
    href: "https://grokbot.dev/use-cases/newsletter-unsubscribe-audit/",
    domains: ["Personal"],
    summary: `${GROKBOT_DEV_NOTE} Every unsubscribe attempt is logged in a progress file.`,
    takeaways: [
      "The human gate sits between audit and action.",
      "It works slowly, a few senders at a time.",
    ],
  }),
  indexedFromX({
    slug: "vision-md-triage",
    project: "VISION.md issue triage",
    creator: "Kun Chen",
    whatItDoes:
      "A maintainer writes a VISION.md for each repo, and a Bot judges every incoming issue and PR against it, building the aligned ones and setting the rest aside.",
    href: "https://grokbot.dev/use-cases/vision-md-so-agents-self-triage/",
    domains: ["Engineering"],
    summary: `${GROKBOT_DEV_NOTE} The idea is to steer by stated direction instead of reviewing every plan.`,
    takeaways: [
      "Write down where the project is going before asking a Bot to triage.",
      "The maintainer stops being the triage bottleneck.",
    ],
  }),
  indexedFromX({
    slug: "overwatch-shared-vm",
    project: "Overwatch",
    creator: "scheemunai",
    whatItDoes:
      "A housekeeper Bot for the computer your Bots share: organizes each workspace, backs up to a private git repo on weekdays, archives temp files after 7 days and deletes them after 30.",
    href: "https://grokbot.dev/use-cases/overwatch-keep-your-bot-vm-clean-and-backed-up/",
    domains: ["Engineering"],
    summary: `${GROKBOT_DEV_NOTE} It also keeps a live registry of Bots and files a weekly review.`,
    takeaways: [
      "Backups never include secrets.",
      "It never touches project folders.",
    ],
  }),
  indexedFromX({
    slug: "support-ticket-fixer",
    project: "Support ticket fixer",
    creator: "Wilson (euboid)",
    whatItDoes:
      "Each incoming ticket is checked against docs, code and logs; bugs get a root-cause analysis, a PR and a Linear issue, feature requests go to the board, and a reply is drafted in the owner’s voice.",
    href: "https://grokbot.dev/use-cases/support-ticket-fixer/",
    domains: ["Engineering"],
    summary: `${GROKBOT_DEV_NOTE} grokbot.dev labels its autonomy as acting with approval.`,
    takeaways: [
      "The customer reply is drafted, not sent.",
      "Bugs and feature requests take different paths.",
    ],
    relatedJobsHref: "/jobs",
  }),
];

export const WILD_PROJECTS: WildProject[] = [
  ...GUIDE_PROJECTS,
  ...NEWS_PROJECTS,
  ...MARKETPLACE_PROJECTS,
  ...COMMUNITY_PROJECTS,
];

export function wildProject(slug: string): WildProject | undefined {
  return WILD_PROJECTS.find((p) => p.slug === slug);
}

export function wildMatches(project: WildProject, filter: WildFilter): boolean {
  if (filter === "All") return true;
  if (filter === "Official") return project.status === "Official" || project.source === "Official";
  if (filter === "X" || filter === "GitHub" || filter === "Medium" || filter === "Marketplace") {
    return project.source === filter;
  }
  if (filter === "Engineering" || filter === "Marketing" || filter === "Personal") {
    return project.domains.includes(filter);
  }
  const _exhaustive: never = filter;
  return _exhaustive;
}

export function wildProjectsInSection(section: WildSection): WildProject[] {
  return WILD_PROJECTS.filter((p) => p.section === section);
}

export function relatedWildProjects(slug: string, limit = 3): WildProject[] {
  const current = wildProject(slug);
  if (!current) return [];
  return WILD_PROJECTS.filter((p) => p.slug !== slug && p.section === current.section).slice(0, limit);
}
