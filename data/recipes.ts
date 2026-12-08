import type { Recipe } from "@/lib/content/types";

/**
 * Copyable skill and routine recipes. Original wording written for this
 * site. Trigger kinds follow the official routine-triggers reference:
 * a schedule, an app event (GitHub, Slack, Linear, Sentry, PagerDuty,
 * Gmail, the Bot's own email address, a webhook), or a watch that checks
 * an app or web page on an interval. Oversight levels are this guide's
 * editorial suggestion, not a product setting.
 */
export const RECIPES: Recipe[] = [
  /* ------------------------------------------------------- Engineering */
  {
    slug: "daily-engineering-briefing",
    kind: "routine",
    title: "Daily engineering briefing",
    area: "Engineering",
    summary:
      "A linked weekday summary of open pull requests, failed CI, blocked issues and near deadlines, split into urgent and informational.",
    trigger: { kind: "schedule", detail: "Weekdays at 8:00 AM in your time zone" },
    prompt:
      "Set up a routine for every weekday at 8:00 AM. Check our GitHub repositories and the Linear team “Platform.” Summarize: pull requests waiting on review for more than a day, CI runs that failed on main or on open pull requests since yesterday, issues marked blocked, and anything due in the next three working days. Put each item under “Urgent” or “Informational,” one line each, with a link and the owner’s name. Post the briefing in this chat. Do not merge, close, label, comment on, re-run or modify anything. If GitHub or Linear can’t be reached, say which one failed at the top and send what you have instead of using yesterday’s data.",
    prerequisites: [
      "GitHub and Linear connected to the Bot",
      "The list of repositories and the Linear team to cover",
      "Bot time zone set in Settings",
    ],
    tools: ["GitHub", "Linear"],
    outputs: [
      "One briefing in the Bot’s chat each weekday morning",
      "Urgent and Informational sections, each item linked with an owner",
      "A note naming any source that failed",
    ],
    permissions: [
      "Read pull requests, reviews and CI status in the named repositories",
      "Read issues, statuses and due dates in the named Linear team",
    ],
    approvals: [],
    onFailure:
      "If a source fails or returns nothing, say so at the top of the briefing and never fill the gap with older data. If nothing is urgent, say “Nothing urgent” rather than skipping the run.",
    oversight: "low",
  },
  {
    slug: "ci-failure-first-look",
    kind: "routine",
    title: "First look at a failed main build",
    area: "Engineering",
    summary:
      "When CI fails on the main branch, the Bot reads the logs, finds the likely commit and posts a short diagnosis.",
    trigger: {
      kind: "event",
      detail: "GitHub: CI fails on the main branch of one named repository",
    },
    prompt:
      "Create a routine that runs when CI fails on the main branch of our web repository on GitHub. Open the failed run, read the logs, and find the first failing step. Compare against the last green run and list the commits in between. Tell me, in this chat: the failing test or step, the error in one or two lines, the most likely commit with a link, and whether it looks like a flaky test or a real break. Mark your confidence as high, medium or low. Do not re-run the build, revert commits, push branches or comment on the pull request. If the logs have expired or are unreadable, say that plainly and link the run.",
    prerequisites: [
      "GitHub connected, plus the GitHub trigger connection the Bot asks for",
      "The repository name and the branch to watch",
    ],
    tools: ["GitHub"],
    outputs: [
      "A diagnosis message per failed run",
      "Link to the suspected commit and the failing step",
      "Flaky-or-real call with a confidence level",
    ],
    permissions: ["Read CI runs, logs and commits in one repository"],
    approvals: ["Re-running CI", "Reverting a commit or pushing any branch", "Commenting on a pull request"],
    onFailure:
      "If logs are missing or truncated, report what could not be read and link the run instead of guessing a cause. If several failures arrive together, group them into one message.",
    oversight: "low",
  },
  {
    slug: "sentry-issue-triage-draft",
    kind: "routine",
    title: "Triage new Sentry issues",
    area: "Engineering",
    summary:
      "For each new Sentry issue in production, the Bot gathers context and drafts a Linear issue for you to file.",
    trigger: {
      kind: "event",
      detail: "Sentry: an issue is created in the production project",
    },
    prompt:
      "Make a routine that runs when a new issue is created in our Sentry production project. Read the stack trace, the first and latest events, the release it started in, and how many users it touches. Search Linear for an existing issue about the same error. Then post in this chat: a one-line summary, affected users and frequency, suspected code area, and either the matching Linear link or a drafted Linear issue (title, description, steps to reproduce, severity suggestion). Ask me before creating or updating anything in Linear. Do not resolve, archive or assign Sentry issues. If the issue has fewer than five events, list it in a short “watching” line instead of a full draft.",
    prerequisites: [
      "Sentry and Linear connected",
      "The Sentry project name and the Linear team for bugs",
    ],
    tools: ["Sentry", "Linear"],
    outputs: [
      "Short triage note per new issue",
      "Link to a matching Linear issue, or a ready-to-file draft",
    ],
    permissions: ["Read Sentry issues and events", "Search Linear issues"],
    approvals: ["Creating or updating a Linear issue", "Resolving, archiving or assigning a Sentry issue"],
    onFailure:
      "If Sentry returns no event details, post the issue link with “details unavailable.” If Linear search fails, say so and do not claim there is no duplicate.",
    oversight: "review",
  },
  {
    slug: "incident-context-pack",
    kind: "routine",
    title: "Incident context pack",
    area: "Engineering",
    summary:
      "When a PagerDuty incident triggers, the Bot collects recent deploys, related errors and a starter timeline.",
    trigger: {
      kind: "event",
      detail: "PagerDuty: an incident is triggered on the named services",
    },
    prompt:
      "Set up a routine for when a PagerDuty incident is triggered on the “checkout” or “payments” service. Within the first few minutes, gather: the incident title and urgency, deploys merged on GitHub in the past six hours for those services, new or spiking Sentry issues in the same window, and the on-call responder. Post a context pack in this chat with a starter timeline (time, event, link) and three questions worth checking first. Do not acknowledge, resolve or escalate the incident, roll back deploys, or post in any Slack channel. If a source is slow or unavailable, send what you have and list what is missing.",
    prerequisites: [
      "PagerDuty, GitHub and Sentry connected",
      "Names of the services to cover",
    ],
    tools: ["PagerDuty", "GitHub", "Sentry"],
    outputs: [
      "Context pack with a starter timeline",
      "Recent deploys and errors with links",
      "Three suggested first checks",
    ],
    permissions: [
      "Read PagerDuty incidents",
      "Read merged pull requests in named repositories",
      "Read Sentry issues",
    ],
    approvals: [
      "Acknowledging, escalating or resolving an incident",
      "Any rollback or production change",
      "Posting outside this chat",
    ],
    onFailure:
      "Send a partial pack rather than waiting, and name each source that did not answer. Never mark a cause as confirmed; label it as a lead.",
    oversight: "review",
  },
  {
    slug: "pull-request-review-checklist",
    kind: "skill",
    title: "Pull request review checklist",
    area: "Engineering",
    summary:
      "A consistent first-pass review of a pull request: scope, risk, tests and questions, written as a draft review.",
    prompt:
      "Save this as a skill called “PR first pass.” When I give you a GitHub pull request link: read the description, the diff and the linked issue. Check that the change matches the stated goal, look for missing tests, risky areas (auth, payments, migrations, public APIs), unclear names and leftover debug code. Return a draft review with three parts: Summary (two sentences), Must fix, and Worth discussing, each point tied to a file and line. Add a risk rating of low, medium or high with one reason. Do not approve, request changes, comment or merge on GitHub; I post the review myself. If the diff is too large to read fully, say which files you skipped.",
    prerequisites: ["GitHub connected with read access to the repository"],
    tools: ["GitHub"],
    outputs: [
      "Draft review with Summary, Must fix and Worth discussing",
      "Risk rating with a reason",
      "List of any files not reviewed",
    ],
    permissions: ["Read pull requests, diffs and linked issues"],
    approvals: ["Posting a review or comment", "Approving or merging a pull request"],
    onFailure:
      "If the pull request can’t be opened, say whether it is an access problem or a bad link. Never present a partial review as complete.",
    oversight: "low",
  },
  {
    slug: "release-notes-from-merged-prs",
    kind: "skill",
    title: "Release notes from merged pull requests",
    area: "Engineering",
    summary:
      "Turns the pull requests merged between two tags into plain-English release notes for users and an internal changelog.",
    prompt:
      "Save a skill called “Release notes.” When I name a repository and two tags or dates, list every pull request merged in that range on GitHub. Group them into New, Improved, Fixed and Internal. Write two versions: user-facing notes in plain English (no ticket numbers, no internal names) and an internal changelog with pull request links and authors. Flag anything that looks like a breaking change or needs a migration at the top. Leave out pull requests labeled “skip-changelog.” Save both as a Google Doc and share the link here. Do not publish a GitHub release or post the notes anywhere. If a pull request has no description, use its title and mark it “needs wording.”",
    prerequisites: [
      "GitHub connected",
      "Google Docs or Google Drive connected for the output",
    ],
    tools: ["GitHub", "Google Docs"],
    outputs: [
      "User-facing release notes",
      "Internal changelog with links",
      "Breaking-change flags",
    ],
    permissions: ["Read merged pull requests and tags", "Create a document in Google Drive"],
    approvals: ["Publishing a GitHub release", "Sharing the document outside your team"],
    onFailure:
      "If a tag can’t be found, ask for the right one instead of guessing a range. List any pull request that could not be read.",
    oversight: "review",
  },
  {
    slug: "bug-reproduction-pack",
    kind: "skill",
    title: "Bug reproduction pack",
    area: "Engineering",
    summary:
      "A repeatable method for turning a vague bug report into confirmed steps, evidence and a draft issue.",
    prompt:
      "Save a skill called “Repro pack.” When I hand you a bug report, a support ticket or a Slack message: restate the expected and actual behavior. Try to reproduce it on staging using the Bot’s browser, never on production. Record exact steps, the account type used, browser details, and screenshots of each step. Check Sentry for matching errors in the same time window. Return: Reproduced (yes, no, or partly), numbered steps, evidence links, suspected area, and a drafted Linear issue. Ask me before filing the issue. Do not use real customer accounts or data. If you can’t reproduce it after three tries, say what you tried and what information would help.",
    prerequisites: [
      "A staging URL and a test login saved in Vault",
      "Sentry and Linear connected",
    ],
    tools: ["Sentry", "Linear"],
    outputs: [
      "Reproduced yes/no/partly with numbered steps",
      "Screenshots and error links",
      "Draft Linear issue",
    ],
    permissions: [
      "Use the Bot’s browser on the staging site",
      "Read Sentry issues",
      "Search Linear",
    ],
    approvals: ["Filing the Linear issue", "Any action on production"],
    onFailure:
      "If staging is down or the test login fails, stop and report it instead of trying production. Say clearly when the bug was not reproduced.",
    oversight: "review",
  },

  /* --------------------------------------------------------- Marketing */
  {
    slug: "weekly-search-performance-report",
    kind: "routine",
    title: "Weekly search performance report",
    area: "Marketing",
    summary:
      "A Monday report on clicks, impressions and the pages and queries that moved most in organic search.",
    trigger: { kind: "schedule", detail: "Mondays at 9:00 AM in your time zone" },
    prompt:
      "Set up a routine for every Monday at 9:00 AM. Pull last week’s Google Search Console data for our main site and compare it with the week before. Report: total clicks and impressions with the change, the ten pages that gained or lost the most clicks, queries that moved into or out of the top ten positions, and pages with high impressions but low click-through. Add Google Analytics sessions and conversions for the top landing pages. Add a new tab to the “SEO weekly” Google Sheet and post a five-line summary with the sheet link here. Do not change the site, submit sitemaps or request indexing. If either source has incomplete data for the week, say so rather than comparing partial numbers.",
    prerequisites: [
      "Google Search Console and Google Analytics connected for the property",
      "An existing Google Sheet named for the report",
    ],
    tools: ["Google Search Console", "Google Analytics", "Google Sheets"],
    outputs: [
      "New weekly tab in the report sheet",
      "Five-line summary in chat",
      "Lists of rising and falling pages and queries",
    ],
    permissions: [
      "Read Search Console and Analytics data",
      "Edit one named Google Sheet",
    ],
    approvals: ["Submitting sitemaps or indexing requests", "Any change to the live site"],
    onFailure:
      "If data for the latest days is still processing, note the date range actually covered. If a source fails, post what is available and name the missing source.",
    oversight: "low",
  },
  {
    slug: "competitor-pricing-page-watch",
    kind: "routine",
    title: "Competitor pricing page watch",
    area: "Marketing",
    summary:
      "Checks a few competitor pricing pages and tells you only when a plan, price or limit changes.",
    trigger: {
      kind: "watch",
      detail: "Watches up to five web pages, checked every 6 hours (personal Bot only)",
    },
    prompt:
      "Set up a routine that watches these competitor pricing pages every six hours: [paste up to five URLs]. When a page changes, tell me what changed: plan names, prices, billing terms, usage limits, or features moved between plans. Show the old and new wording side by side, with the page link and the time you noticed. Ignore changes to layout, images, cookie banners and footers. Add each confirmed change as a row in the “Competitor changes” Google Sheet. Do not contact the competitor, sign up for trials or enter any payment details. If a page fails to load twice in a row, tell me once and keep checking.",
    prerequisites: [
      "Up to five public pricing page URLs",
      "Google Sheets connected, with a sheet for the log",
    ],
    tools: ["Google Sheets"],
    outputs: [
      "Message per meaningful change with before and after",
      "Row added to the change log",
    ],
    permissions: ["Read public web pages", "Add rows to one Google Sheet"],
    approvals: ["Signing up for anything or entering payment details"],
    onFailure:
      "If a page blocks the check or stops loading, report it once with the error and keep the last good version as the baseline. Do not report layout-only changes.",
    oversight: "low",
  },
  {
    slug: "ad-spend-pacing-check",
    kind: "routine",
    title: "Ad spend pacing check",
    area: "Marketing",
    summary:
      "A daily check of Google Ads spend against the monthly budget, with suggested changes you approve or ignore.",
    trigger: { kind: "schedule", detail: "Every day at 10:00 AM in your time zone" },
    prompt:
      "Create a routine for every day at 10:00 AM. In Google Ads, compare month-to-date spend for each active campaign with its monthly budget in the “Budgets” Google Sheet. Flag campaigns pacing more than 15% over or under, and campaigns where cost per conversion rose more than 25% week over week. For each flag, show the current daily budget, a proposed value, and the expected effect on month-end spend. Post this in chat only when something is flagged. Do not change budgets, bids, ads or campaign status. Ask me before any change, and make one change per approval. If conversion data looks delayed, say so instead of judging cost per conversion.",
    prerequisites: [
      "Google Ads connected",
      "A Google Sheet with monthly budgets per campaign",
    ],
    tools: ["Google Ads", "Google Sheets"],
    outputs: [
      "Pacing table for flagged campaigns",
      "Proposed budget values with expected effect",
    ],
    permissions: ["Read Google Ads campaigns and metrics", "Read the budget sheet"],
    approvals: ["Changing any budget, bid, ad or campaign status"],
    onFailure:
      "If the budget sheet is missing a campaign, list it as “no budget on file” rather than inventing one. If Google Ads fails, skip the run and say so.",
    oversight: "approval",
  },
  {
    slug: "campaign-brief-builder",
    kind: "skill",
    title: "Campaign brief builder",
    area: "Marketing",
    summary:
      "Turns a rough campaign idea into a one-page brief with audience, message, channels, budget and success measures.",
    prompt:
      "Save a skill called “Campaign brief.” When I describe a campaign idea, ask up to five questions about anything missing: goal, audience, offer, budget, dates. Then write a one-page brief with these headings: Goal and measure of success, Audience, Key message and proof points, Channels and formats, Timeline, Budget, Risks, and Open questions. Use our positioning doc in Google Drive for messaging and point out where the idea conflicts with it. Keep it under 600 words. Save it as a Google Doc in the Campaigns folder and send me the link. Do not book media, create ads or email anyone. If I don’t know the budget, leave a range and mark it as an assumption.",
    prerequisites: [
      "Google Drive connected",
      "A positioning or messaging doc the Bot can read",
    ],
    tools: ["Google Drive", "Google Docs"],
    outputs: ["One-page campaign brief as a Google Doc", "List of open questions and assumptions"],
    permissions: ["Read the positioning doc", "Create a doc in one Drive folder"],
    approvals: ["Booking media or creating ads", "Sending the brief to anyone outside the team"],
    onFailure:
      "If the positioning doc can’t be found, say so and write the brief without it, marking messaging as unchecked.",
    oversight: "low",
  },
  {
    slug: "newsletter-issue-draft",
    kind: "skill",
    title: "Newsletter issue draft",
    area: "Marketing",
    summary:
      "Assembles a newsletter draft from your recent posts and notes, in your format, ready for you to review and schedule.",
    prompt:
      "Save a skill called “Newsletter draft.” When I ask for a new issue, gather what we published since the last issue (blog posts, product updates, events) from the links I give and the “Newsletter ideas” Notion page. Write an issue in our usual structure: subject line plus two alternatives, a short opening, three to five sections with one link each, and a closing line. Match the tone of the last three issues. Create it as a draft in beehiiv and send me the preview link. Do not schedule or send the issue, and do not change the subscriber list. If there are fewer than three items worth including, tell me and suggest skipping or merging with next week.",
    prerequisites: ["beehiiv connected", "Notion connected with the ideas page shared"],
    tools: ["beehiiv", "Notion"],
    outputs: ["Draft issue in beehiiv", "Three subject line options", "Preview link in chat"],
    permissions: ["Create drafts in beehiiv", "Read one Notion page"],
    approvals: ["Scheduling or sending the issue", "Any change to subscribers"],
    onFailure:
      "If beehiiv refuses the draft, paste the full issue into chat so nothing is lost. Never send to test lists without asking.",
    oversight: "approval",
  },
  {
    slug: "social-post-variants",
    kind: "skill",
    title: "Social post variants",
    area: "Marketing",
    summary:
      "Writes platform-specific versions of one announcement and queues them as drafts for review.",
    prompt:
      "Save a skill called “Social variants.” When I give you an announcement or a link, write three versions for each channel I name: one direct, one question-led, one with a concrete detail or number from the source. Respect each platform’s length limits and keep hashtags to two at most. Never state a fact that is not in the source; if a claim needs checking, mark it with [check]. Add the variants to Buffer as drafts only, and send me a table with channel, text, and character count. Do not schedule or publish anything. If the source is behind a login or paywall, ask me for the text instead of guessing.",
    prerequisites: ["Buffer connected with the channels you want"],
    tools: ["Buffer"],
    outputs: ["Draft posts in Buffer", "Table of variants with character counts"],
    permissions: ["Create drafts in Buffer"],
    approvals: ["Scheduling or publishing any post"],
    onFailure:
      "If Buffer is unavailable, return the variants in chat. Flag any claim that could not be traced to the source.",
    oversight: "approval",
  },
  {
    slug: "landing-page-review",
    kind: "skill",
    title: "Landing page review",
    area: "Marketing",
    summary:
      "A structured critique of a landing page: clarity, proof, calls to action, speed and search basics.",
    prompt:
      "Save a skill called “Landing page review.” When I give you a URL, open it on desktop and mobile widths in the Bot’s browser. Check: can a first-time visitor say what this is and who it is for within five seconds; is there one clear primary action; are claims backed by proof; are forms short; do the title tag and meta description match the page; are there broken links or slow images. If Google Search Console is connected, add the top queries for that page. Return a scored checklist (pass, fix, unclear) and the five changes you would make first, with screenshots. Do not edit the page or submit any forms.",
    prerequisites: ["A public or staging URL", "Optional: Google Search Console connected"],
    tools: ["Google Search Console"],
    outputs: [
      "Scored checklist",
      "Top five recommended changes",
      "Desktop and mobile screenshots",
    ],
    permissions: ["Open the page in the Bot’s browser", "Read Search Console data for the page"],
    approvals: ["Submitting any form on the page", "Editing the page"],
    onFailure:
      "If the page needs a login, ask for a test login through a Secure Form rather than in chat. Mark any check that could not run as “unclear.”",
    oversight: "low",
  },

  /* ------------------------------------------------------------- Sales */
  {
    slug: "pre-meeting-account-brief",
    kind: "routine",
    title: "Pre-meeting account brief",
    area: "Sales",
    summary:
      "Each morning, a short brief for every external sales meeting on today’s calendar.",
    trigger: { kind: "schedule", detail: "Weekdays at 7:30 AM in your time zone" },
    prompt:
      "Set up a routine for weekdays at 7:30 AM. Look at today’s Google Calendar for meetings with people outside our company. For each, find the company and contacts in HubSpot and the last three email threads in Gmail. Write a brief of no more than 150 words per meeting: who is attending and their role, deal stage and amount, what was promised last time, open questions, and one suggested goal for the call. Post all briefs in one message here, in meeting order. Do not email attendees, change the calendar, or edit HubSpot records. If a contact is not in HubSpot, say “not in CRM” and use only what the calendar invite shows.",
    prerequisites: ["Google Calendar, Gmail and HubSpot connected"],
    tools: ["Google Calendar", "Gmail", "HubSpot"],
    outputs: ["One message with a brief per external meeting", "Deal stage and last commitments per account"],
    permissions: ["Read calendar events", "Read Gmail threads", "Read HubSpot contacts, companies and deals"],
    approvals: ["Emailing attendees", "Editing calendar events or CRM records"],
    onFailure:
      "If there are no external meetings, send a one-line note. If HubSpot or Gmail fails, send briefs from the sources that worked and say which one is missing.",
    oversight: "low",
  },
  {
    slug: "inbound-demo-request-triage",
    kind: "routine",
    title: "Inbound demo request triage",
    area: "Sales",
    summary:
      "When a demo request lands in Gmail, the Bot researches the company, checks the CRM and drafts a reply.",
    trigger: {
      kind: "event",
      detail: "Gmail: new mail whose subject includes “demo request” (the routine’s only trigger)",
    },
    prompt:
      "Create a routine that runs when new mail arrives in my Gmail with “demo request” in the subject. Read the request, look up the company’s public website, and check HubSpot for an existing contact, company or open deal. Score the fit as strong, possible or weak against our criteria: [paste criteria]. Post a summary here with the score, the reason, any existing owner, and a drafted reply that offers two time slots from my Google Calendar this week. Save the reply as a Gmail draft. Do not send it, book the meeting or create CRM records without my OK. If the sender’s company can’t be identified, say so and draft a short reply asking one qualifying question.",
    prerequisites: ["Gmail, Google Calendar and HubSpot connected", "Written fit criteria"],
    tools: ["Gmail", "Google Calendar", "HubSpot"],
    outputs: ["Fit score with reasons", "Gmail draft reply with two time options", "Note of existing CRM owner"],
    permissions: ["Read Gmail and create drafts", "Read calendar free/busy", "Read HubSpot records"],
    approvals: ["Sending the reply", "Creating calendar events", "Creating or updating HubSpot records"],
    onFailure:
      "If the request is spam or not a demo request, label it “not a lead” in chat and draft nothing. If HubSpot fails, say the duplicate check did not run.",
    oversight: "approval",
  },
  {
    slug: "stale-deal-review",
    kind: "routine",
    title: "Stale deal review",
    area: "Sales",
    summary:
      "A Friday list of open opportunities with no activity in two weeks, each with a suggested next step.",
    trigger: { kind: "schedule", detail: "Fridays at 3:00 PM in your time zone" },
    prompt:
      "Set up a routine for every Friday at 3:00 PM. In Salesforce, find my open opportunities with no logged activity in the last 14 days, or with a close date already in the past. For each, show: account, amount, stage, close date, last activity and what it was. Suggest one next step and, where it makes sense, a two-sentence follow-up email I could send. Sort by amount, largest first. Post the list here. Do not update stages, close dates or amounts, and do not send any email. If an opportunity has no contact role, list it separately as “no contact on record.”",
    prerequisites: ["Salesforce connected with access to your opportunities"],
    tools: ["Salesforce"],
    outputs: ["Sorted list of stale or overdue deals", "Suggested next step and draft follow-up per deal"],
    permissions: ["Read Salesforce opportunities, activities and contacts"],
    approvals: ["Changing any opportunity field", "Sending follow-up emails"],
    onFailure:
      "If Salesforce can’t be reached, post a one-line failure note instead of an empty list. If nothing is stale, say so.",
    oversight: "low",
  },
  {
    slug: "call-recap-to-crm",
    kind: "routine",
    title: "Call recap to CRM",
    area: "Sales",
    summary:
      "When a new recorded call appears in Gong, the Bot writes a recap and proposes the CRM updates.",
    trigger: {
      kind: "watch",
      detail: "Watches Gong for new recorded calls, checked every 30 minutes (personal Bot only)",
    },
    prompt:
      "Set up a routine that checks Gong every 30 minutes for new recorded calls where I was a participant. For each new call, write a recap: attendees, pains they described in their own words, budget or timing signals, objections, next steps with owners and dates. Then propose the HubSpot updates: a note to log, a next-step task, and any stage change, each with the reason. Post it here and wait for my OK before writing to HubSpot. Draft a follow-up email in Gmail but do not send it. Skip internal calls. If the transcript is missing or under five minutes long, note the call and skip the recap.",
    prerequisites: ["Gong, HubSpot and Gmail connected", "Your own personal Bot (watching apps is personal only)"],
    tools: ["Gong", "HubSpot", "Gmail"],
    outputs: ["Call recap per external call", "Proposed CRM note, task and stage change", "Follow-up email draft"],
    permissions: ["Read Gong calls and transcripts", "Read HubSpot", "Create Gmail drafts"],
    approvals: ["Writing notes, tasks or stage changes to HubSpot", "Sending the follow-up email"],
    onFailure:
      "If Gong returns no transcript, list the call with “no transcript” and stop. If the HubSpot deal can’t be matched, ask which deal it belongs to.",
    oversight: "approval",
  },
  {
    slug: "discovery-call-prep",
    kind: "skill",
    title: "Discovery call prep",
    area: "Sales",
    summary:
      "A repeatable research-and-questions sheet for a first call with a new prospect.",
    prompt:
      "Save a skill called “Discovery prep.” When I name a company and a contact, research: what the company sells, size, recent news from the last six months, likely tools they use, and the contact’s role and background from public sources. Check HubSpot for past conversations. Write a one-page prep sheet: company snapshot, why they might need us, three hypotheses about their pain, eight open questions ordered from broad to specific, and red flags that would make them a poor fit. Cite a link for each fact. Do not contact the person or connect with them anywhere. If public information is thin, say so instead of filling gaps with guesses.",
    prerequisites: ["HubSpot connected (optional)", "Company name and contact name"],
    tools: ["HubSpot"],
    outputs: ["One-page prep sheet with sources", "Eight discovery questions", "Fit red flags"],
    permissions: ["Browse public websites", "Read HubSpot records"],
    approvals: ["Contacting the prospect in any channel"],
    onFailure:
      "Mark any unverified detail as unconfirmed. If the company can’t be identified with confidence, ask me which one I mean.",
    oversight: "low",
  },
  {
    slug: "post-call-follow-up-email",
    kind: "skill",
    title: "Post-call follow-up email",
    area: "Sales",
    summary:
      "Drafts a follow-up that restates what the buyer said, confirms next steps and attaches only what was promised.",
    prompt:
      "Save a skill called “Call follow-up.” When I paste call notes or point you to a Granola note, draft a follow-up email. Open with a thank-you of one line. Restate the buyer’s main goal and two pains in their own words. List agreed next steps with owners and dates. Include only the resources I promised on the call, linked from Google Drive. Keep it under 180 words, no hype, no discount talk unless I mentioned it. Save it as a Gmail draft in the existing thread and send me the link. Do not send the email. If a next step has no date, write “[date?]” so I fill it in.",
    prerequisites: ["Gmail connected", "Granola or Google Drive connected if notes live there"],
    tools: ["Gmail", "Granola", "Google Drive"],
    outputs: ["Gmail draft in the right thread", "List of any missing dates or owners"],
    permissions: ["Read call notes", "Create Gmail drafts", "Read and link Drive files"],
    approvals: ["Sending the email", "Sharing Drive files with external people"],
    onFailure:
      "If the original thread can’t be found, create a new draft and say so. If notes are missing next steps, ask rather than inventing them.",
    oversight: "approval",
  },
  {
    slug: "account-plan-one-pager",
    kind: "skill",
    title: "Account plan one-pager",
    area: "Sales",
    summary:
      "Builds a one-page plan for a key account from CRM history, call notes and public news.",
    prompt:
      "Save a skill called “Account plan.” When I name an account, gather Salesforce opportunities, contacts and activity for the past year, recent Gong call themes, and public news. Write a one-page plan: where we stand (products used, revenue, renewal date), people map (champion, economic buyer, blockers, gaps), their priorities this year, three growth ideas each tied to evidence, risks, and the next 30 days of actions. Put it in a Google Doc and send me the link. Do not update Salesforce or reach out to anyone at the account. If the people map has gaps, list them as questions instead of guessing roles.",
    prerequisites: ["Salesforce and Google Docs connected", "Gong connected (optional)"],
    tools: ["Salesforce", "Gong", "Google Docs"],
    outputs: ["Account plan Google Doc", "People map with gaps listed", "30-day action list"],
    permissions: ["Read Salesforce records", "Read Gong calls", "Create a Google Doc"],
    approvals: ["Updating Salesforce", "Contacting anyone at the account"],
    onFailure:
      "If a source is unavailable, finish the plan from the others and mark the affected sections as incomplete.",
    oversight: "low",
  },

  /* ----------------------------------------------------------- Support */
  {
    slug: "urgent-ticket-escalation-summary",
    kind: "routine",
    title: "Urgent ticket escalation summary",
    area: "Support",
    summary:
      "When someone reacts with a siren emoji in the support channel, the Bot writes an escalation summary for engineering.",
    trigger: {
      kind: "event",
      detail: "Slack: someone reacts with :rotating_light: in #support-escalations",
    },
    prompt:
      "Create a routine that runs when anyone reacts with :rotating_light: to a message in #support-escalations on Slack. Open the message and any Intercom conversation it links. Write an escalation summary: customer and plan, what they tried to do, what happened instead, when it started, how many customers seem affected, and what support already tried. Search Linear for an existing issue and link it, or draft a new one. Post the summary here and propose a short thread reply for Slack. Ask me before posting to Slack or creating the Linear issue. Do not reply to the customer. If the message has no ticket link, ask in this chat which conversation it refers to.",
    prerequisites: [
      "Slack connected and the app invited to the channel",
      "Intercom and Linear connected",
    ],
    tools: ["Slack", "Intercom", "Linear"],
    outputs: ["Escalation summary", "Matching or drafted Linear issue", "Proposed Slack thread reply"],
    permissions: ["Read the Slack channel", "Read Intercom conversations", "Search Linear"],
    approvals: ["Posting in Slack", "Creating a Linear issue", "Replying to the customer"],
    onFailure:
      "If the linked conversation can’t be opened, summarize from the Slack message alone and say the ticket was unreadable.",
    oversight: "approval",
  },
  {
    slug: "weekly-support-themes",
    kind: "routine",
    title: "Weekly support themes",
    area: "Support",
    summary:
      "A Monday roll-up of what customers wrote in about last week, grouped into themes with counts and examples.",
    trigger: { kind: "schedule", detail: "Mondays at 10:00 AM in your time zone" },
    prompt:
      "Set up a routine for Mondays at 10:00 AM. Read last week’s closed and open conversations in Zoho Desk. Group them into themes (for example billing, login, a specific feature), with a count, a trend versus the previous week, and two short anonymized example quotes per theme. Highlight any new theme with more than five tickets. Add a section on slow tickets: anything open longer than three days. Write the report to the “Support themes” Notion page as a new dated section and post the top five themes here. Remove customer names and emails from quotes. Do not reply to, close or reassign tickets. If ticket volume is under 20, say the sample is small.",
    prerequisites: ["Zoho Desk and Notion connected", "A Notion page for the report"],
    tools: ["Zoho Desk", "Notion"],
    outputs: ["Dated theme report in Notion", "Top five themes in chat", "List of slow tickets"],
    permissions: ["Read Zoho Desk tickets", "Edit one Notion page"],
    approvals: ["Replying to, closing or reassigning tickets"],
    onFailure:
      "If Zoho Desk returns only part of the week, state the date range covered. If Notion fails, post the full report in chat.",
    oversight: "low",
  },
  {
    slug: "fix-shipped-customer-update",
    kind: "routine",
    title: "Fix shipped: customer update drafts",
    area: "Support",
    summary:
      "When a customer-reported bug moves to Done in Linear, the Bot drafts updates for every linked conversation.",
    trigger: {
      kind: "event",
      detail: "Linear: an issue in the Support team changes status to Done",
    },
    prompt:
      "Create a routine for when an issue in our Linear “Support” team changes status to Done. Read the issue and find the customer conversations linked to it in Intercom. For each customer, draft a short reply: what was fixed in plain words, whether they need to do anything, and an offer to help if it still happens. Use their name and keep it under 90 words. Leave the replies as notes or drafts, not sent messages, and list them here with links. Ask me before sending any of them. If the issue has no linked conversations, post one line saying so. If the fix description is too technical to explain, ask the assignee’s wording through me.",
    prerequisites: ["Linear and Intercom connected", "Bug issues linked to Intercom conversations"],
    tools: ["Linear", "Intercom"],
    outputs: ["Draft reply per affected customer", "List of conversations covered"],
    permissions: ["Read Linear issues", "Read Intercom conversations and add notes"],
    approvals: ["Sending any customer reply"],
    onFailure:
      "If a linked conversation is closed or missing, list it separately. Never send a reply because a draft could not be saved.",
    oversight: "approval",
  },
  {
    slug: "support-reply-drafting",
    kind: "skill",
    title: "Support reply drafting",
    area: "Support",
    summary:
      "Writes accurate, calm replies to customer tickets using your help center and past answers.",
    prompt:
      "Save a skill called “Support reply.” When I give you a ticket, read the whole conversation and the customer’s plan. Search our help center and the “Approved answers” Notion page for the right answer. Draft a reply that: answers the actual question first, gives numbered steps where needed, links one help article, and ends with a clear next step. Use plain words, no blame, no promises about dates or refunds unless I approve them. If the answer depends on account data you can’t see, say what you would need to check. Return the draft and a confidence level. Do not send the reply or change the ticket status.",
    prerequisites: ["Help center URL", "Notion connected with approved answers", "Intercom or Zoho Desk connected"],
    tools: ["Intercom", "Zoho Desk", "Notion"],
    outputs: ["Draft reply", "Linked help article", "Confidence level and open checks"],
    permissions: ["Read tickets", "Read Notion and the help center"],
    approvals: ["Sending the reply", "Promising refunds, credits or dates"],
    onFailure:
      "If no approved answer covers the question, say so and draft a holding reply rather than inventing a policy.",
    oversight: "approval",
  },
  {
    slug: "refund-request-review",
    kind: "skill",
    title: "Refund request review",
    area: "Support",
    summary:
      "Checks a refund request against your policy and payment history, then prepares the refund for approval.",
    prompt:
      "Save a skill called “Refund review.” When I share a refund request, find the customer in Stripe and list their charges, refunds and subscription status. Compare the request with our refund policy: [paste policy]. Return: eligible, partly eligible or not eligible, with the policy line that decides it, the exact amount and charge, and a draft reply to the customer. If I agree, prepare the refund in Stripe and ask me to approve the exact amount before issuing it. Never issue a refund, credit or discount on your own. If the customer has more than one account or the charge can’t be matched, stop and ask.",
    prerequisites: ["Stripe connected", "Written refund policy"],
    tools: ["Stripe"],
    outputs: ["Eligibility decision with the deciding policy line", "Exact refund amount and charge", "Draft customer reply"],
    permissions: ["Read Stripe customers, charges and subscriptions", "Create refunds only after approval"],
    approvals: ["Issuing any refund or credit", "Sending the customer reply"],
    onFailure:
      "If Stripe data can’t be matched to the customer, stop before any action and say what is missing. If a refund attempt is refused, report the error and do not retry.",
    oversight: "approval",
  },
  {
    slug: "help-article-from-tickets",
    kind: "skill",
    title: "Help article from solved tickets",
    area: "Support",
    summary:
      "Turns a cluster of solved tickets into a draft help-center article.",
    prompt:
      "Save a skill called “Help article.” When I give you a topic or a set of solved tickets, read them and pull out the common question, the steps that actually solved it, and the mistakes customers made along the way. Write a draft article: a title phrased as the customer’s question, a two-sentence answer, numbered steps, a short “If this didn’t work” section, and related links. Use our product’s exact button names only if they appear in the tickets or the current help center; otherwise mark them [check label]. Save it to Google Docs and send the link. Do not publish to the help center. Remove all customer details.",
    prerequisites: ["Access to the tickets (Intercom or Zoho Desk)", "Google Docs connected"],
    tools: ["Intercom", "Zoho Desk", "Google Docs"],
    outputs: ["Draft help article in Google Docs", "List of labels to verify"],
    permissions: ["Read tickets", "Create a Google Doc"],
    approvals: ["Publishing the article"],
    onFailure:
      "If the tickets show more than one fix, describe each and ask which is current rather than merging them.",
    oversight: "review",
  },
  {
    slug: "escalation-handoff-note",
    kind: "skill",
    title: "Escalation handoff note",
    area: "Support",
    summary:
      "A standard handoff note so the next person on a ticket does not have to reread the whole thread.",
    prompt:
      "Save a skill called “Handoff note.” When I give you a ticket that needs to move to another person or team, write a handoff note with: one-line problem, customer impact and urgency, what has been tried and the result of each step, what the customer has been told (with exact promises quoted), open questions, and the suggested next action. Keep it under 200 words and use bullet points. Add it as an internal note on the ticket only after I confirm. Do not reassign the ticket or message the customer. If the thread contradicts itself, point out the contradiction instead of picking one version.",
    prerequisites: ["Intercom or Zoho Desk connected"],
    tools: ["Intercom", "Zoho Desk"],
    outputs: ["Handoff note under 200 words", "Quoted promises made to the customer"],
    permissions: ["Read tickets", "Add internal notes after confirmation"],
    approvals: ["Adding the internal note", "Reassigning the ticket"],
    onFailure:
      "If part of the thread can’t be loaded, say which messages are missing at the top of the note.",
    oversight: "review",
  },

  /* -------------------------------------------------------- Operations */
  {
    slug: "vendor-renewal-tracker",
    kind: "routine",
    title: "Vendor renewal tracker",
    area: "Operations",
    summary:
      "A monthly check of contract and subscription renewals due in the next 60 days, with notice dates.",
    trigger: { kind: "schedule", detail: "The 1st of every month at 9:00 AM in your time zone" },
    prompt:
      "Set up a routine for the 1st of each month at 9:00 AM. Read the “Vendors” Google Sheet and find contracts or subscriptions that renew in the next 60 days. For each, show the vendor, owner, renewal date, cost, notice period and the last date to cancel or renegotiate. Flag any where the notice date falls within 14 days. Add a Google Calendar reminder for each notice date on my calendar only, and post the list here. Do not cancel, renew, or contact vendors, and do not invite anyone to the reminders. If a row is missing a renewal date or notice period, list it under “Needs data.”",
    prerequisites: ["Google Sheets and Google Calendar connected", "A vendor sheet with renewal dates"],
    tools: ["Google Sheets", "Google Calendar"],
    outputs: ["List of upcoming renewals with notice dates", "Private calendar reminders", "Rows needing data"],
    permissions: ["Read one Google Sheet", "Create events on your own calendar"],
    approvals: ["Cancelling or renewing any contract", "Contacting vendors"],
    onFailure:
      "If the sheet structure changed and columns can’t be found, stop and describe what changed rather than guessing.",
    oversight: "low",
  },
  {
    slug: "weekly-ops-status-rollup",
    kind: "routine",
    title: "Weekly operations status roll-up",
    area: "Operations",
    summary:
      "A Friday roll-up of project progress from Asana, drafted for the team channel.",
    trigger: { kind: "schedule", detail: "Fridays at 4:00 PM in your time zone" },
    prompt:
      "Create a routine for Fridays at 4:00 PM. In Asana, review the projects in the “Operations” portfolio. For each project: status color, tasks completed this week, tasks overdue with owners, and the next milestone date. Write a roll-up with a three-line summary on top, then one short block per project, overdue items first. Post the draft here and propose the version for the #ops-weekly Slack channel. Ask me before posting to Slack. Do not change task dates, owners or statuses in Asana. If a project has no update this week, say “no update” instead of skipping it.",
    prerequisites: ["Asana and Slack connected", "The portfolio name"],
    tools: ["Asana", "Slack"],
    outputs: ["Weekly roll-up draft", "Proposed Slack post"],
    permissions: ["Read Asana projects and tasks", "Post in one Slack channel after approval"],
    approvals: ["Posting to Slack", "Changing tasks in Asana"],
    onFailure:
      "If Asana fails, post a short note that the roll-up did not run and why. Never post an old roll-up as new.",
    oversight: "review",
  },
  {
    slug: "new-hire-setup-checklist",
    kind: "routine",
    title: "New hire setup checklist",
    area: "Operations",
    summary:
      "When your HR system sends a new-hire webhook, the Bot builds the setup checklist and drafts the welcome note.",
    trigger: {
      kind: "event",
      detail: "Webhook: your HR system posts the new hire’s details to the routine’s URL",
    },
    prompt:
      "Create a webhook routine. When it receives a new hire’s name, role, team, manager and start date, build their setup checklist from the “Onboarding” Notion template: accounts to request, equipment, first-week meetings, and training. Create a copy of the checklist in Notion with due dates counted back from the start date, and draft a welcome email to the manager with the checklist link. List here which accounts need access granted and by whom. Do not create accounts, grant access, order equipment or send the email; ask me first for each. If the payload is missing the start date or manager, stop and post what was received.",
    prerequisites: ["Notion connected with an onboarding template", "Your HR system able to send a webhook"],
    tools: ["Notion", "Gmail"],
    outputs: ["Dated checklist in Notion", "Draft welcome email", "List of access requests"],
    permissions: ["Read and duplicate a Notion template", "Create Gmail drafts"],
    approvals: ["Granting any account access", "Ordering equipment", "Sending the welcome email"],
    onFailure:
      "If the webhook body is incomplete, do no setup work and post the fields that are missing.",
    oversight: "approval",
  },
  {
    slug: "meeting-notes-to-actions",
    kind: "skill",
    title: "Meeting notes to action items",
    area: "Operations",
    summary:
      "Extracts decisions and action items from meeting notes and proposes tasks with owners and dates.",
    prompt:
      "Save a skill called “Actions from notes.” When I give you meeting notes, a transcript or a Granola note, pull out: decisions made, action items with owner and due date, and questions left open. Only list an owner if a person was clearly named; otherwise write “owner?”. Return a short table, then propose Asana tasks for each action. Create the tasks only after I confirm the list. Do not email or message attendees. If two people seem to own the same action, show both and ask.",
    prerequisites: ["Granola or Google Docs for notes", "Asana connected for tasks"],
    tools: ["Granola", "Google Docs", "Asana"],
    outputs: ["Decisions, actions and open questions table", "Proposed Asana tasks"],
    permissions: ["Read meeting notes", "Create Asana tasks after confirmation"],
    approvals: ["Creating Asana tasks", "Messaging attendees"],
    onFailure:
      "If the notes are too thin to find clear actions, say so and list what was discussed instead of inventing tasks.",
    oversight: "review",
  },
  {
    slug: "sop-writer",
    kind: "skill",
    title: "Standard operating procedure writer",
    area: "Operations",
    summary:
      "Turns a rough process description or a completed task into a clear, testable procedure.",
    prompt:
      "Save a skill called “SOP writer.” When I describe a process or point you to one we just did together, write a standard operating procedure with: purpose, when to use it, who owns it, tools and access needed, numbered steps (one action each), checks that confirm each key step worked, what to do when something goes wrong, and what needs a manager’s approval. Use plain words and short sentences. Mark any step you are unsure about with [confirm]. Save it as a Google Doc in the SOPs folder. Do not share it beyond that folder. If the process has a step that sends money or changes access, call that out at the top.",
    prerequisites: ["Google Drive connected with an SOPs folder"],
    tools: ["Google Docs", "Google Drive"],
    outputs: ["SOP document", "List of steps marked [confirm]"],
    permissions: ["Create docs in one Drive folder"],
    approvals: ["Sharing the SOP outside the folder"],
    onFailure:
      "If key steps are unknown, write the SOP with clear gaps rather than plausible-sounding filler.",
    oversight: "low",
  },
  {
    slug: "access-review-prep",
    kind: "skill",
    title: "Access review prep",
    area: "Operations",
    summary:
      "Prepares a quarterly access review: who has access to what, and which accounts look unused or out of date.",
    prompt:
      "Save a skill called “Access review prep.” When I name the apps to review, export the current user lists I give you or that the connected admin tools can read. Compare them with the “Team roster” Google Sheet. Flag: people who left but still have access, accounts with admin rights, accounts not used in 90 days if the app shows last login, and shared or generic accounts. Return a table per app with the flags and a suggested action. Do not remove users, change roles or reset passwords. Each change needs my approval, one app at a time. If an app does not show last login, say so rather than marking accounts inactive.",
    prerequisites: ["Team roster in Google Sheets", "Admin read access or exported user lists for each app"],
    tools: ["Google Sheets"],
    outputs: ["Flag table per app", "Suggested actions list"],
    permissions: ["Read user lists", "Read the roster sheet"],
    approvals: ["Removing users", "Changing roles or permissions", "Resetting credentials"],
    onFailure:
      "If an app’s user list can’t be read, list the app as “not reviewed” with the reason. Never treat a missing list as no users.",
    oversight: "approval",
  },

  /* ----------------------------------------------------------- Finance */
  {
    slug: "vendor-invoice-intake",
    kind: "routine",
    title: "Vendor invoice intake",
    area: "Finance",
    summary:
      "Invoices sent to the Bot’s email address are read, checked and prepared as draft bills.",
    trigger: {
      kind: "event",
      detail: "Bot email: mail arrives at the Bot’s address from listed vendor domains",
    },
    prompt:
      "Set up a routine that runs when mail reaches your Bot email address from our vendor domains: [list domains]. Open the attached invoice and read the vendor, invoice number, date, due date, line items, tax and total. Check Intuit QuickBooks for the vendor and for a bill with the same invoice number. If it is new, prepare a draft bill and show it here with the matched expense account. Flag totals that differ more than 10% from the vendor’s last bill. Do not approve, schedule or pay bills, and do not reply to the vendor. If the attachment is unreadable or missing, list the email and ask me to check it.",
    prerequisites: ["Bot email address set up", "Intuit QuickBooks connected", "List of vendor domains"],
    tools: ["Bot email", "Intuit QuickBooks"],
    outputs: ["Extracted invoice details", "Duplicate check result", "Draft bill for review"],
    permissions: ["Read mail sent to the Bot", "Read vendors and bills in QuickBooks", "Create draft bills"],
    approvals: ["Approving or paying a bill", "Replying to the vendor"],
    onFailure:
      "If an invoice can’t be read or matched to a vendor, do not create a bill; post the email link and what was unclear.",
    oversight: "approval",
  },
  {
    slug: "weekly-cash-snapshot",
    kind: "routine",
    title: "Weekly cash snapshot",
    area: "Finance",
    summary:
      "A Monday view of cash balances, money in and out last week, and large payments due soon.",
    trigger: { kind: "schedule", detail: "Mondays at 8:30 AM in your time zone" },
    prompt:
      "Create a routine for Mondays at 8:30 AM. From Mercury, get current balances and last week’s money in and money out. From Stripe, get last week’s payouts and failed payments. From Intuit QuickBooks, list bills due in the next 14 days and overdue invoices owed to us. Write a snapshot: cash today versus a week ago, top five inflows and outflows, upcoming bills, overdue receivables with days late, and anything unusual. Post it here. Do not move money, pay bills, or send reminders to customers. If any balance is older than 24 hours, show its timestamp.",
    prerequisites: ["Mercury, Stripe and Intuit QuickBooks connected"],
    tools: ["Mercury", "Stripe", "Intuit QuickBooks"],
    outputs: ["Weekly cash snapshot", "Upcoming bills and overdue receivables lists"],
    permissions: ["Read bank balances and transactions", "Read Stripe payouts", "Read QuickBooks bills and invoices"],
    approvals: ["Any transfer or payment", "Sending payment reminders"],
    onFailure:
      "If one source fails, send the snapshot without it and say which totals are incomplete. Never estimate a balance.",
    oversight: "low",
  },
  {
    slug: "missing-receipt-reminders",
    kind: "routine",
    title: "Missing receipt reminders",
    area: "Finance",
    summary:
      "A twice-monthly list of card transactions missing receipts, with reminder drafts for each cardholder.",
    trigger: { kind: "schedule", detail: "The 1st and 15th of each month at 10:00 AM in your time zone" },
    prompt:
      "Set up a routine for the 1st and 15th of each month at 10:00 AM. In Ramp, find card transactions older than five days with no receipt or memo. Group them by cardholder. For each person, draft a short, friendly reminder listing date, merchant and amount, with a link to upload. Post the full list here with the drafts. Ask me before sending any reminder. Do not lock cards, change limits, or edit transactions. Skip anything under $25 unless our policy says otherwise. If someone has more than ten missing receipts, flag them separately.",
    prerequisites: ["Ramp connected", "Your receipt policy threshold"],
    tools: ["Ramp"],
    outputs: ["Missing receipts by cardholder", "Reminder draft per person"],
    permissions: ["Read Ramp transactions and receipts"],
    approvals: ["Sending reminders", "Locking cards or changing limits"],
    onFailure:
      "If Ramp data is incomplete, list the date range covered. Do not send partial reminders.",
    oversight: "approval",
  },
  {
    slug: "month-end-close-checklist",
    kind: "skill",
    title: "Month-end close checklist",
    area: "Finance",
    summary:
      "A guided month-end close: reconciliations, accruals and review items, tracked in one sheet.",
    prompt:
      "Save a skill called “Month-end close.” When I start a close for a given month, copy the “Close checklist” Google Sheet into a new tab for that month. Work through the read-only steps: check that bank and card accounts in Intuit QuickBooks are reconciled to the statement date, list uncategorized transactions, list open bills and invoices older than 60 days, and compare revenue and top expense lines with the prior month, explaining any change over 15%. Mark each step done, blocked or needs review in the sheet. Propose journal entries but never post them. Do not close the books or change locked periods. If a reconciliation is out by any amount, stop that step and show the difference.",
    prerequisites: ["Intuit QuickBooks connected", "A close checklist in Google Sheets"],
    tools: ["Intuit QuickBooks", "Google Sheets"],
    outputs: ["Month tab with step statuses", "Variance explanations", "Proposed journal entries"],
    permissions: ["Read QuickBooks reports and transactions", "Edit the checklist sheet"],
    approvals: ["Posting journal entries", "Closing the period", "Recategorizing transactions"],
    onFailure:
      "If a report can’t be pulled, mark the step blocked with the error and continue with the rest.",
    oversight: "approval",
  },
  {
    slug: "bill-payment-run-prep",
    kind: "skill",
    title: "Bill payment run prep",
    area: "Finance",
    summary:
      "Prepares a payment run for review: which bills to pay, from which account, with checks against duplicates.",
    prompt:
      "Save a skill called “Payment run prep.” When I ask for a payment run, list approved, unpaid bills in Xero due within the date I give. For each: vendor, invoice number, amount, due date, and bank details on file. Check for duplicates (same vendor and amount within 30 days) and for bank details changed in the last 30 days, and flag both at the top. Show the total and the account balance it would come from. Do not pay, schedule or approve anything. I approve the exact list and total, and every changed bank detail must be confirmed with the vendor by phone before payment.",
    prerequisites: ["Xero connected"],
    tools: ["Xero"],
    outputs: ["Proposed payment list with total", "Duplicate and bank-change flags"],
    permissions: ["Read Xero bills, contacts and bank accounts"],
    approvals: ["Paying, scheduling or approving any bill"],
    onFailure:
      "If bank details or balances can’t be read, stop and report it; never prepare a run on partial data.",
    oversight: "approval",
  },
  {
    slug: "budget-variance-commentary",
    kind: "skill",
    title: "Budget variance commentary",
    area: "Finance",
    summary:
      "Writes plain-English explanations of budget versus actual variances for a monthly report.",
    prompt:
      "Save a skill called “Variance commentary.” When I give you a month, compare actuals from Intuit QuickBooks with the budget in the “Budget” Google Sheet by department and account. For every line off by more than 10% and $1,000, write one or two sentences: what drove it, whether it is timing or a real change, and whether it repeats next month. Back each explanation with the transactions behind it. Where you can’t tell the cause, say “cause unclear” and list what to ask. Return a table plus a five-line summary for leadership. Do not edit the budget sheet or QuickBooks.",
    prerequisites: ["Intuit QuickBooks connected", "Budget in Google Sheets"],
    tools: ["Intuit QuickBooks", "Google Sheets"],
    outputs: ["Variance table with commentary", "Five-line leadership summary"],
    permissions: ["Read QuickBooks reports", "Read the budget sheet"],
    approvals: [],
    onFailure:
      "If budget and actual categories don’t line up, show the unmatched lines instead of forcing a match.",
    oversight: "review",
  },

  /* ---------------------------------------------------------- Research */
  {
    slug: "competitor-news-digest",
    kind: "routine",
    title: "Competitor news digest",
    area: "Research",
    summary:
      "A weekly digest of news, launches and hiring signals for a short list of competitors.",
    trigger: { kind: "schedule", detail: "Thursdays at 4:00 PM in your time zone" },
    prompt:
      "Set up a routine for Thursdays at 4:00 PM. For each competitor on this list: [names and websites], check their blog, changelog, press page and recent news from the past seven days. Report launches, pricing changes, funding, leadership changes and notable job postings. One line per item with the date and a link, grouped by competitor, followed by three sentences on what it might mean for us, labeled as interpretation. Post it here and append it to the “Competitor digest” Google Doc. Skip rumors without a primary source. If nothing changed for a competitor, write “no changes found.”",
    prerequisites: ["List of competitors and their websites", "Google Docs connected"],
    tools: ["Google Docs"],
    outputs: ["Weekly digest grouped by competitor", "Short interpretation section", "Appended running doc"],
    permissions: ["Browse public websites", "Edit one Google Doc"],
    approvals: [],
    onFailure:
      "If a site blocks access, note it and continue. Never present a secondary report as confirmed without a primary link.",
    oversight: "low",
  },
  {
    slug: "regulation-page-watch",
    kind: "routine",
    title: "Regulation and policy page watch",
    area: "Research",
    summary:
      "Watches official guidance pages and summarizes what changed and who it affects.",
    trigger: {
      kind: "watch",
      detail: "Watches up to three official web pages, checked every 12 hours (personal Bot only)",
    },
    prompt:
      "Set up a routine that watches these official pages every 12 hours: [up to three URLs]. When the text changes, quote the changed passage before and after, summarize the change in two sentences, and say who in our company it could affect. Note any new effective date or deadline. Do not interpret it as legal advice; end each summary with “Check with counsel before acting.” Ignore menu, layout and date-stamp changes. If a page moves or returns an error, tell me once and include the last version you saw.",
    prerequisites: ["URLs of the official pages", "A personal Bot (web page watches are personal only)"],
    tools: [],
    outputs: ["Before-and-after quote of the change", "Two-sentence summary with affected teams", "Effective dates if stated"],
    permissions: ["Read public web pages"],
    approvals: [],
    onFailure:
      "If a page errors or moves, report it once and keep the last good copy as the baseline.",
    oversight: "review",
  },
  {
    slug: "reading-list-digest",
    kind: "routine",
    title: "Saved reading digest",
    area: "Research",
    summary:
      "A Sunday digest of the articles and highlights you saved during the week, connected to your open questions.",
    trigger: { kind: "schedule", detail: "Sundays at 6:00 PM in your time zone" },
    prompt:
      "Set up a routine for Sundays at 6:00 PM. Read the documents and highlights I saved in Readwise this week. For each item, write a two-sentence summary and the single most useful idea, with the link. Then connect them to my open research questions on the “Questions” Notion page: which items help answer which question, and where they disagree. Finish with three items worth rereading. Post it here. Do not change my Readwise library or the Notion page. If I saved nothing this week, send one line and stop.",
    prerequisites: ["Readwise and Notion connected"],
    tools: ["Readwise", "Notion"],
    outputs: ["Summaries with links", "Links between items and open questions", "Three items to reread"],
    permissions: ["Read Readwise documents and highlights", "Read one Notion page"],
    approvals: [],
    onFailure:
      "If an item’s full text is unavailable, summarize only the highlights and say so.",
    oversight: "low",
  },
  {
    slug: "source-checked-research-brief",
    kind: "skill",
    title: "Source-checked research brief",
    area: "Research",
    summary:
      "A method for answering a research question with primary sources, clear confidence and visible gaps.",
    prompt:
      "Save a skill called “Research brief.” When I give you a question, first restate it and list what would count as a good answer. Search for primary sources first: official documents, filings, datasets, papers, then reputable reporting. For each key claim, record the source, date and a short quote. Where sources disagree, show both. Write a brief: answer in three sentences, key findings with citations, confidence (high, medium, low) and why, and what is still unknown. Never cite a source you did not open. Do not pay for or sign up to access anything without asking me. If you can’t find a primary source, say so.",
    prerequisites: ["A clear question and the depth you want"],
    tools: [],
    outputs: ["Three-sentence answer", "Cited findings with quotes", "Confidence rating and known gaps"],
    permissions: ["Browse public websites"],
    approvals: ["Paying for or signing up to any source"],
    onFailure:
      "If sources are paywalled or thin, report that limit and lower the confidence rather than relying on summaries.",
    oversight: "low",
  },
  {
    slug: "customer-interview-synthesis",
    kind: "skill",
    title: "Customer interview synthesis",
    area: "Research",
    summary:
      "Turns a batch of interview transcripts into themes, quotes and open questions.",
    prompt:
      "Save a skill called “Interview synthesis.” When I point you to interview transcripts in Google Drive or Otter.ai, read each one fully. For each interview, note the person’s role, their goal, the problems they described, workarounds and strong quotes. Then group across interviews: themes with how many people raised each, verbatim quotes, and contradictions. Separate what people said they do from what they described actually doing. Write the synthesis to a Google Doc and send me the link. Do not contact participants. Use first names or participant numbers only. If fewer than five interviews are included, say the findings are early.",
    prerequisites: ["Transcripts in Google Drive or Otter.ai", "Google Docs connected"],
    tools: ["Google Drive", "Otter.ai", "Google Docs"],
    outputs: ["Per-interview notes", "Cross-interview themes with counts and quotes", "Contradictions and open questions"],
    permissions: ["Read transcripts", "Create a Google Doc"],
    approvals: ["Contacting participants", "Sharing the doc outside the team"],
    onFailure:
      "If a transcript is incomplete, mark it and exclude it from theme counts.",
    oversight: "low",
  },
  {
    slug: "survey-results-analysis",
    kind: "skill",
    title: "Survey results analysis",
    area: "Research",
    summary:
      "Analyzes a survey’s responses with honest sample sizes, charts and coded open-ended answers.",
    prompt:
      "Save a skill called “Survey analysis.” When I name a Typeform survey, pull all responses into a new Google Sheet. Report the response count and completion rate first. For each closed question, give counts and percentages, and break down by segment if I name one. Code open-ended answers into themes and show counts with three example answers each. Mark any result based on fewer than 30 responses as low confidence. Write a one-page summary with the five most important findings. Do not email respondents or change the survey. If a question changed partway through collection, split the results by version.",
    prerequisites: ["Typeform and Google Sheets connected"],
    tools: ["Typeform", "Google Sheets"],
    outputs: ["Response data sheet", "Question-by-question results", "Coded open answers and a one-page summary"],
    permissions: ["Read Typeform responses", "Create a Google Sheet"],
    approvals: ["Contacting respondents", "Editing or closing the survey"],
    onFailure:
      "If responses can’t be exported in full, report the count retrieved and do not extrapolate.",
    oversight: "low",
  },

  /* ----------------------------------------------------------- Content */
  {
    slug: "content-calendar-check",
    kind: "routine",
    title: "Content calendar check",
    area: "Content",
    summary:
      "A Monday check of the editorial calendar: what is due, what is late and what is missing an owner.",
    trigger: { kind: "schedule", detail: "Mondays at 9:30 AM in your time zone" },
    prompt:
      "Set up a routine for Mondays at 9:30 AM. Read the “Editorial calendar” database in Notion. List pieces due in the next two weeks with status, writer, editor and due date. Flag anything past due, anything without a writer or editor, and drafts that haven’t been edited in seven days. Suggest which piece to move if the week is overloaded. Post the summary here and propose a short message for #content in Slack. Ask me before posting to Slack. Do not change dates, statuses or owners in Notion.",
    prerequisites: ["Notion connected with the calendar database", "Slack connected"],
    tools: ["Notion", "Slack"],
    outputs: ["Two-week calendar summary", "Late and unassigned pieces", "Proposed Slack message"],
    permissions: ["Read the Notion database", "Post in one Slack channel after approval"],
    approvals: ["Posting in Slack", "Changing calendar entries"],
    onFailure:
      "If the database fields changed, list what could not be read rather than guessing statuses.",
    oversight: "review",
  },
  {
    slug: "draft-edit-on-request",
    kind: "routine",
    title: "Edit pass when a draft is tagged",
    area: "Content",
    summary:
      "When a writer reacts with a pencil emoji on a draft link in Slack, the Bot runs an edit pass and suggests changes.",
    trigger: {
      kind: "event",
      detail: "Slack: someone reacts with :pencil2: in #content-drafts",
    },
    prompt:
      "Create a routine that runs when someone reacts with :pencil2: to a message in #content-drafts on Slack that links a Google Doc. Open the doc and edit it against our style guide in Google Drive: clear headline, a first paragraph that states the point, short sentences, no unsupported claims, consistent terms, and working links. Add your changes as suggestions and comments in the doc, never direct edits. Post a three-line summary of the main issues here and propose a thread reply for Slack. Ask me before posting in Slack. If the doc isn’t shared with you, say so in this chat.",
    prerequisites: ["Slack connected and the app invited to the channel", "Google Docs and Google Drive connected", "A written style guide"],
    tools: ["Slack", "Google Docs", "Google Drive"],
    outputs: ["Suggested edits and comments in the doc", "Three-line summary", "Proposed Slack reply"],
    permissions: ["Read the Slack channel", "Comment and suggest in shared Google Docs"],
    approvals: ["Posting in Slack", "Making direct edits to the doc"],
    onFailure:
      "If the doc can’t be opened, report the access problem and do nothing else.",
    oversight: "review",
  },
  {
    slug: "old-post-refresh-audit",
    kind: "routine",
    title: "Old post refresh audit",
    area: "Content",
    summary:
      "A monthly list of published posts losing search traffic, with what to update in each.",
    trigger: { kind: "schedule", detail: "First Tuesday of each month at 10:00 AM in your time zone" },
    prompt:
      "Set up a routine for the first Tuesday of each month at 10:00 AM. In Google Search Console, find blog posts whose clicks fell more than 25% over the last three months compared with the three before. For the ten biggest drops, open the post on WordPress and check: outdated facts or dates, broken links, missing answers to the queries people now use, and thin sections. Write a refresh plan per post with specific changes and the queries to target. Post it here. Do not edit, update or republish posts in WordPress. If a post has too little traffic to judge, leave it off the list.",
    prerequisites: ["Google Search Console and WordPress connected"],
    tools: ["Google Search Console", "WordPress"],
    outputs: ["Ten posts with traffic change", "Refresh plan per post"],
    permissions: ["Read Search Console data", "Read WordPress posts"],
    approvals: ["Editing or republishing any post"],
    onFailure:
      "If Search Console data is incomplete for the period, state the dates covered before listing posts.",
    oversight: "low",
  },
  {
    slug: "blog-post-style-edit",
    kind: "skill",
    title: "Blog post style edit",
    area: "Content",
    summary:
      "A consistent line edit against your style guide, with every change explained.",
    prompt:
      "Save a skill called “Style edit.” When I give you a draft, edit it against our style guide in Google Drive. Check: the main point appears in the first two sentences, each paragraph does one job, sentences are short, terms match our glossary, claims have a source, headings say what the section delivers, and the ending gives the reader a next step. Return the edited text with tracked suggestions, plus a list of the ten most important changes and why. Keep the writer’s voice; don’t rewrite paragraphs that already work. Flag any fact you could not verify with [source?]. Do not publish or share the draft.",
    prerequisites: ["Style guide in Google Drive", "Google Docs connected"],
    tools: ["Google Drive", "Google Docs"],
    outputs: ["Edited draft with suggestions", "Ten key changes with reasons", "Unverified facts flagged"],
    permissions: ["Read the style guide", "Suggest edits in the draft"],
    approvals: ["Publishing or sharing the draft"],
    onFailure:
      "If the style guide can’t be found, edit for clarity only and say the guide was not applied.",
    oversight: "low",
  },
  {
    slug: "long-form-to-social-and-email",
    kind: "skill",
    title: "Long-form to social and email",
    area: "Content",
    summary:
      "Turns one article, talk or video transcript into short posts, a newsletter blurb and quote cards text.",
    prompt:
      "Save a skill called “Repurpose.” When I give you an article, talk transcript or video transcript, pull out the five strongest ideas, each with a supporting line from the source. Write: five short social posts, one thread of up to six posts, a newsletter blurb of about 80 words, and three pull quotes. Quote speakers exactly; never change a quote’s meaning. Keep a source note for each item. Add the posts to Buffer as drafts and return everything in a table. Do not schedule or publish anything. If the source is under 600 words, make fewer pieces rather than stretching it.",
    prerequisites: ["Buffer connected (optional)", "The source text or transcript"],
    tools: ["Buffer"],
    outputs: ["Social posts and a thread", "Newsletter blurb", "Pull quotes with source notes"],
    permissions: ["Create drafts in Buffer"],
    approvals: ["Scheduling or publishing any post"],
    onFailure:
      "If Buffer is unavailable, return everything in chat. If a quote can’t be found verbatim, drop it.",
    oversight: "approval",
  },
  {
    slug: "interview-to-article",
    kind: "skill",
    title: "Interview to article",
    area: "Content",
    summary:
      "Shapes an interview transcript into a readable article draft without changing what the person said.",
    prompt:
      "Save a skill called “Interview article.” When I give you an interview transcript, find the story: the person’s main point, the moment that explains it, and the practical takeaway. Draft an article of 800 to 1,200 words with a headline, a short intro, sections with clear headings, and direct quotes that are exact or lightly cleaned of filler words only. Put any paraphrase in your own words, not quote marks. List every quote used with its timestamp. Save as a Google Doc. Do not send the draft to the interviewee or publish it; I will ask them to check their quotes. If the transcript is unclear in places, mark them [unclear] rather than guessing.",
    prerequisites: ["Transcript (Otter.ai, Google Drive or pasted)", "Google Docs connected"],
    tools: ["Otter.ai", "Google Docs"],
    outputs: ["Article draft", "Quote list with timestamps", "Unclear passages flagged"],
    permissions: ["Read the transcript", "Create a Google Doc"],
    approvals: ["Sending the draft to the interviewee", "Publishing"],
    onFailure:
      "If parts of the transcript are missing, write around them and list the gaps at the top.",
    oversight: "review",
  },

  /* -------------------------------------------------------- Job search */
  {
    slug: "target-company-job-watch",
    kind: "routine",
    title: "Target company job watch",
    area: "Job search",
    summary:
      "Watches the careers pages of a few target companies and tells you when a matching role appears.",
    trigger: {
      kind: "watch",
      detail: "Watches up to five careers pages, checked every 4 hours (personal Bot only)",
    },
    prompt:
      "Set up a routine that watches these careers pages every four hours: [up to five URLs]. When a new role appears, check it against my criteria: titles like [titles], location [city or remote], seniority [level], and must-haves [list]. For a match, send me the title, team, location, posted date if shown, the link, and three lines on why it fits and one gap. Add matches to the “Job search” Google Sheet. Ignore roles that clearly don’t match. Do not apply, create accounts on the careers site or contact anyone. If a page stops loading, tell me once.",
    prerequisites: ["Careers page URLs (up to five)", "Google Sheets connected", "A personal Bot"],
    tools: ["Google Sheets"],
    outputs: ["Message per matching role", "Row in the tracking sheet"],
    permissions: ["Read public careers pages", "Add rows to one Google Sheet"],
    approvals: ["Applying or creating an account", "Contacting anyone at the company"],
    onFailure:
      "If a careers page moves to a different site, report the new location and ask whether to watch it.",
    oversight: "low",
  },
  {
    slug: "application-reply-tracker",
    kind: "routine",
    title: "Application reply tracker",
    area: "Job search",
    summary:
      "When a recruiter or company replies in Gmail, the Bot updates your tracker and suggests the next step.",
    trigger: {
      kind: "event",
      detail: "Gmail: new mail from companies listed in your tracker (the routine’s only trigger)",
    },
    prompt:
      "Create a routine that runs when new mail arrives in my Gmail from any company domain in my “Job search” Google Sheet. Read the email and decide what it is: rejection, interview request, assessment, offer, or other. Update the matching row with the date, stage and a one-line note. For an interview request, draft a reply with three time slots from my Google Calendar. For a rejection, draft a short thank-you note. Save drafts in Gmail; do not send them or accept calendar invites. If the company isn’t in the sheet, tell me rather than adding a row.",
    prerequisites: ["Gmail, Google Calendar and Google Sheets connected", "A tracker sheet with company domains"],
    tools: ["Gmail", "Google Calendar", "Google Sheets"],
    outputs: ["Updated tracker row", "Draft reply in Gmail", "Short note in chat"],
    permissions: ["Read Gmail and create drafts", "Read calendar free/busy", "Edit one Google Sheet"],
    approvals: ["Sending replies", "Accepting or creating calendar events"],
    onFailure:
      "If the email type is unclear, mark the row “needs review” and quote the key sentence.",
    oversight: "approval",
  },
  {
    slug: "interview-prep-pack",
    kind: "routine",
    title: "Interview prep pack",
    area: "Job search",
    summary:
      "Each evening, a prep pack for any interview on tomorrow’s calendar.",
    trigger: { kind: "schedule", detail: "Every day at 6:00 PM in your time zone" },
    prompt:
      "Set up a routine for every day at 6:00 PM. Check my Google Calendar for interviews tomorrow. For each one, prepare: the company’s product, recent news and stated values; the interviewers’ public backgrounds if names are in the invite; the job description from my “Job search” sheet; eight likely questions and the story from my experience doc in Google Drive that best answers each; and three questions I could ask them. Keep it under two pages. Post it here. If there are no interviews tomorrow, send nothing. Do not contact the company or the interviewers.",
    prerequisites: ["Google Calendar, Google Sheets and Google Drive connected", "An experience or stories doc"],
    tools: ["Google Calendar", "Google Sheets", "Google Drive"],
    outputs: ["Prep pack per interview", "Likely questions matched to your stories", "Questions to ask"],
    permissions: ["Read calendar events", "Read one sheet and one doc", "Browse public websites"],
    approvals: ["Contacting the company or interviewers"],
    onFailure:
      "If the invite lacks a company name, ask me which application it belongs to.",
    oversight: "low",
  },
  {
    slug: "resume-tailoring",
    kind: "skill",
    title: "Resume tailoring",
    area: "Job search",
    summary:
      "Adapts your master resume to one job description without adding anything you haven’t done.",
    prompt:
      "Save a skill called “Tailor resume.” When I give you a job description, compare it with my master resume in Google Drive. List the top eight requirements and how my experience matches each: strong, partial, or missing. Then make a tailored copy: reorder bullets so the most relevant come first, use the job’s wording where it truly describes my work, and trim to two pages. Never add a skill, title, metric or employer that isn’t in my master resume. Show every change in a list. Save the copy as a new Google Doc named for the company and role. Do not submit applications.",
    prerequisites: ["Master resume in Google Drive", "Google Docs connected"],
    tools: ["Google Drive", "Google Docs"],
    outputs: ["Requirement match table", "Tailored resume copy", "List of every change"],
    permissions: ["Read the master resume", "Create a Google Doc"],
    approvals: ["Submitting any application"],
    onFailure:
      "If a requirement can’t be matched honestly, list it as missing rather than stretching an existing bullet.",
    oversight: "review",
  },
  {
    slug: "cover-letter-draft",
    kind: "skill",
    title: "Cover letter draft",
    area: "Job search",
    summary:
      "Writes a short, specific cover letter grounded in your real experience and the company’s own words.",
    prompt:
      "Save a skill called “Cover letter.” When I give you a job posting and the company name, read the posting and the company’s about page. Write a cover letter of 250 to 350 words: an opening that names the role and one specific reason I want it, two short paragraphs each linking a requirement to a real example from my resume, and a plain closing. No clichés, no claims I can’t back up, no flattery. Keep my tone from the sample letter in Google Drive. Save as a Google Doc. Do not send or upload it anywhere. If the posting has no named hiring manager, use a neutral greeting.",
    prerequisites: ["Resume and a sample letter in Google Drive", "Google Docs connected"],
    tools: ["Google Drive", "Google Docs"],
    outputs: ["Cover letter draft", "Note of which resume examples were used"],
    permissions: ["Read your resume and sample letter", "Browse the company’s public site", "Create a Google Doc"],
    approvals: ["Sending or uploading the letter"],
    onFailure:
      "If the posting is no longer live, tell me before writing.",
    oversight: "review",
  },
  {
    slug: "networking-outreach-drafts",
    kind: "skill",
    title: "Networking outreach drafts",
    area: "Job search",
    summary:
      "Drafts short, personal outreach messages to people at a target company, for you to send yourself.",
    prompt:
      "Save a skill called “Outreach drafts.” When I name a company and up to five people, look at each person’s public profile or writing. Draft a message for each, under 90 words: how I found them, one specific thing from their work, a clear small ask (a 15-minute call or one question), and an easy way to decline. No templates that read the same; each must mention something different. Save them as Gmail drafts if I have their email, otherwise return them in chat. Never send messages, connect with people, or guess email addresses. If you can’t find anything specific about a person, say so instead of writing a generic note.",
    prerequisites: ["Gmail connected (optional)", "Names of people at the company"],
    tools: ["Gmail"],
    outputs: ["Personal draft per contact", "Note on what each draft references"],
    permissions: ["Browse public profiles and sites", "Create Gmail drafts"],
    approvals: ["Sending any message or connection request"],
    onFailure:
      "If a person can’t be identified with confidence, skip them and say why.",
    oversight: "approval",
  },

  /* ---------------------------------------------------- Personal admin */
  {
    slug: "daily-agenda-and-inbox-brief",
    kind: "routine",
    title: "Daily agenda and inbox brief",
    area: "Personal admin",
    summary:
      "A short weekday message with today’s schedule, conflicts, and the emails that need you.",
    trigger: { kind: "schedule", detail: "Weekdays at 7:00 AM in your time zone" },
    prompt:
      "Set up a routine for weekdays at 7:00 AM. From Google Calendar, list today’s events with times, locations or links, and flag overlaps, back-to-back blocks over three hours, and meetings with no agenda. From Gmail, list up to ten unread emails from the last 24 hours that seem to need a reply or decision from me, each with sender, one-line gist and link. Skip newsletters and notifications. Post it here in under 250 words. Do not reply to email, archive, label or accept or decline invites. If my calendar is empty, say so in one line.",
    prerequisites: ["Google Calendar and Gmail connected"],
    tools: ["Google Calendar", "Gmail"],
    outputs: ["Today’s schedule with flags", "Up to ten emails needing you"],
    permissions: ["Read calendar events", "Read Gmail"],
    approvals: ["Replying, archiving or labeling email", "Responding to invites"],
    onFailure:
      "If Gmail or Calendar fails, send the half that worked and name the missing one.",
    oversight: "low",
  },
  {
    slug: "household-bill-reminders",
    kind: "routine",
    title: "Household bill reminders",
    area: "Personal admin",
    summary:
      "A weekly look at bills and renewals due soon, gathered from your inbox and a simple sheet.",
    trigger: { kind: "schedule", detail: "Sundays at 7:00 PM in your time zone" },
    prompt:
      "Set up a routine for Sundays at 7:00 PM. Search my Gmail for bills, statements and renewal notices from the past 30 days, and read my “Bills” Google Sheet. List everything due in the next 14 days: payee, amount if shown, due date, and whether it is on autopay according to the sheet. Flag amounts more than 20% higher than last time and anything overdue. Post the list here. Never pay a bill, log in to a provider, or change payment settings. If a due date isn’t in the email, mark it “check due date.”",
    prerequisites: ["Gmail and Google Sheets connected", "A simple bills sheet"],
    tools: ["Gmail", "Google Sheets"],
    outputs: ["Bills due in 14 days", "Flags for overdue or higher amounts"],
    permissions: ["Search and read Gmail", "Read one Google Sheet"],
    approvals: ["Paying any bill", "Signing in to provider accounts"],
    onFailure:
      "If Gmail search fails, use the sheet alone and say the inbox was not checked.",
    oversight: "low",
  },
  {
    slug: "online-order-tracker",
    kind: "routine",
    title: "Online order tracker",
    area: "Personal admin",
    summary:
      "Logs order and shipping emails into a sheet and tells you when something is late or ready for return.",
    trigger: {
      kind: "event",
      detail: "Gmail: new mail whose subject includes “order” or “shipped” (the routine’s only trigger)",
    },
    prompt:
      "Create a routine that runs when new mail reaches my Gmail with “order,” “shipped” or “delivered” in the subject. Read it and record the store, items, order number, total, expected delivery date, and the return window if stated in my “Orders” Google Sheet, updating the row if the order already exists. Tell me here only when something needs action: a delivery that is late, or a return window closing within five days. Do not start returns, contact stores, or open tracking links that need a login. If an email is a promotion rather than an order, ignore it.",
    prerequisites: ["Gmail and Google Sheets connected", "An orders sheet"],
    tools: ["Gmail", "Google Sheets"],
    outputs: ["Updated orders sheet", "Alerts for late deliveries and closing return windows"],
    permissions: ["Read Gmail", "Edit one Google Sheet"],
    approvals: ["Starting returns", "Contacting stores"],
    onFailure:
      "If an order email can’t be parsed, add a row with the subject and link and mark it “check.”",
    oversight: "low",
  },
  {
    slug: "travel-options-research",
    kind: "skill",
    title: "Travel options research",
    area: "Personal admin",
    summary:
      "Compares flights and stays against your preferences and holds the booking until you approve the exact total.",
    prompt:
      "Save a skill called “Trip options.” When I give you dates, places and a budget, check my Google Calendar for conflicts. Find three flight options and three places to stay that fit my preferences: [airlines, seat, area, must-haves]. For each, show total price with taxes and fees, times, cancellation terms and the link. Recommend one combination and explain why in two sentences. Do not book, hold or pay for anything until I approve the exact item and total. Use only cards and logins saved in Vault, never ones typed in chat. If prices change while you check, show both prices.",
    prerequisites: ["Google Calendar connected", "Preferences written down", "Logins and card in Vault if you plan to book"],
    tools: ["Google Calendar"],
    outputs: ["Three flight and three stay options", "One recommended combination", "Cancellation terms per option"],
    permissions: ["Read calendar", "Browse travel sites in the Bot’s browser"],
    approvals: ["Booking, holding or paying for anything", "Creating accounts on travel sites"],
    onFailure:
      "If a site asks for a CAPTCHA or verification, hand the computer to me rather than retrying. If nothing fits the budget, show the closest options and the gap.",
    oversight: "approval",
  },
  {
    slug: "appointment-scheduling",
    kind: "skill",
    title: "Appointment scheduling",
    area: "Personal admin",
    summary:
      "Finds times that work, drafts the request and books only after you confirm the slot.",
    prompt:
      "Save a skill called “Book appointment.” When I ask to schedule something (a dentist, a repair, a call with a friend), check my Google Calendar for free slots that match the hours I give and leave 30 minutes of travel time for in-person visits. Offer me three options. Once I pick one, draft the booking email or fill the provider’s online form up to the final step, then show me what will be sent. Submit or send only after I say yes. Add the confirmed event to my calendar with the address and any reference number. If the provider’s site needs a phone call, give me the number and a short script.",
    prerequisites: ["Google Calendar connected", "Gmail connected for email bookings"],
    tools: ["Google Calendar", "Gmail"],
    outputs: ["Three time options", "Draft booking request", "Calendar event after confirmation"],
    permissions: ["Read and create calendar events", "Create Gmail drafts", "Fill web forms in the Bot’s browser"],
    approvals: ["Sending the booking email or submitting the form", "Sharing your contact details with a provider"],
    onFailure:
      "If no slot fits, show the nearest options. If the form fails, stop and tell me where it stopped.",
    oversight: "approval",
  },
  {
    slug: "subscription-audit",
    kind: "skill",
    title: "Subscription audit",
    area: "Personal admin",
    summary:
      "Finds recurring charges in your email receipts and suggests which to keep, downgrade or cancel.",
    prompt:
      "Save a skill called “Subscription audit.” When I ask, search my Gmail for receipts and renewal notices from the past 12 months and find recurring charges. Build a table in Google Sheets: service, amount, how often, yearly cost, last receipt date, and renewal date. Mark ones that look duplicated or that I may no longer use, based on what I tell you. Suggest keep, downgrade or cancel for each with one reason. Do not cancel, downgrade or change any subscription, and do not log in to the services. For any I choose to cancel, give me the steps or, if I ask, do it with me watching after I approve each one.",
    prerequisites: ["Gmail and Google Sheets connected"],
    tools: ["Gmail", "Google Sheets"],
    outputs: ["Subscription table with yearly cost", "Keep, downgrade or cancel suggestions"],
    permissions: ["Search Gmail", "Create a Google Sheet"],
    approvals: ["Cancelling or changing any subscription", "Signing in to subscription services"],
    onFailure:
      "If receipts don’t show the amount or frequency, mark the row incomplete rather than estimating.",
    oversight: "approval",
  },
];
