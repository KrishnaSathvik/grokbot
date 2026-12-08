/**
 * Render the 1200×630 Open Graph images for the newer pages into public/og/.
 *
 *   npm run build && npm run og
 *
 * Uses the site's own Bricolage Grotesque font from the build output and the
 * pre-installed Playwright Chromium. Card text is short and descriptive; it
 * makes no claims beyond what the pages say.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const ROOT = path.join(import.meta.dirname, "..");
const require = createRequire(import.meta.url);
const { chromium } = require("playwright") as typeof import("playwright");

interface Card { eyebrow: string; title: string; body: string }
interface Og { file: string; headline: string; support: string; cards: Card[] }

const OGS: Og[] = [
  { file: "overview", headline: "They never log off.", support: "A practical guide to Grok Bot, SpaceXSI’s always-on helpers.", cards: [
    { eyebrow: "Learn", title: "How it works", body: "A cloud computer that stays on." },
    { eyebrow: "Explore", title: "Marketplace Bots", body: "Every one, explained." },
    { eyebrow: "Start", title: "Your first week", body: "Observe, delegate, refine." },
    { eyebrow: "Trust", title: "What it costs", body: "From $30 a month, Premium up." },
  ] },
  { file: "how-it-works", headline: "How Grok Bot works", support: "From assignment to tool use, schedules, and coming back when a decision is needed.", cards: [
    { eyebrow: "01", title: "You assign", body: "A job in plain language." },
    { eyebrow: "02", title: "It works", body: "On its own cloud computer." },
    { eyebrow: "03", title: "Uses your apps", body: "The ones you connect." },
    { eyebrow: "04", title: "Comes back", body: "When it needs your decision." },
  ] },
  { file: "getting-started", headline: "Getting started", support: "What to say on day one, how to pick a first job, and your first week.", cards: [
    { eyebrow: "Stage 1", title: "Observe", body: "See how it works." },
    { eyebrow: "Stage 2", title: "Delegate", body: "Nothing sends, nothing pays." },
    { eyebrow: "Stage 3", title: "Refine", body: "Adjust what it does." },
    { eyebrow: "Stage 4", title: "Loosen", body: "Let it run." },
  ] },
  { file: "blog", headline: "Blog", support: "Explainers, role guides and workflows for Grok Bot.", cards: [
    { eyebrow: "Start here", title: "Grok Bot 1.0", body: "Everything new, through 1.7.0." },
    { eyebrow: "Start here", title: "Pricing", body: "The X Subscription, explained." },
    { eyebrow: "By role", title: "For founders", body: "And small businesses." },
    { eyebrow: "Workflows", title: "Routines", body: "Scheduled and event-triggered." },
  ] },
  { file: "in-the-wild", headline: "In the wild", support: "Real Grok Bot projects, workflows, templates and public experiments.", cards: [
    { eyebrow: "Official", title: "Guides & stories", body: "From SpaceXSI." },
    { eyebrow: "Marketplace", title: "Bots to import", body: "Ready-made setups." },
    { eyebrow: "GitHub", title: "Open source", body: "Public repositories." },
    { eyebrow: "Community", title: "Use cases", body: "Labelled as the poster’s own." },
  ] },
  { file: "bots", headline: "Every Marketplace Bot, explained", support: "Apps, routines, playbooks and how much oversight each one needs.", cards: [
    { eyebrow: "Sales", title: "Account Research Desk", body: "Pre-call briefs and account plans." },
    { eyebrow: "Marketing", title: "SEO & AEO Desk", body: "Briefs for search and AI answers." },
    { eyebrow: "Engineering", title: "Engineer Bot", body: "Boards work and launches agents." },
    { eyebrow: "Personal", title: "The Morning Newspaper", body: "Your email and calendar, laid out." },
  ] },
  { file: "plugins", headline: "Plugins & connectors", support: "Every official plugin and connector, searchable by category.", cards: [
    { eyebrow: "Connector", title: "GitHub", body: "Repos, pull requests and CI." },
    { eyebrow: "Connector", title: "Gmail", body: "Read, sort and draft email." },
    { eyebrow: "Connector", title: "Linear", body: "Issues, statuses and due dates." },
    { eyebrow: "Connector", title: "Slack", body: "Channels, threads and DMs." },
  ] },
  { file: "changelog", headline: "Every Grok Bot release", support: "Desktop, iPhone and Android release notes, searchable.", cards: [
    { eyebrow: "Desktop", title: "New", body: "What each release adds." },
    { eyebrow: "iPhone", title: "Improved", body: "What got better." },
    { eyebrow: "Android", title: "Fixed", body: "What stopped breaking." },
    { eyebrow: "Daily", title: "Imported", body: "From the official changelog." },
  ] },
  { file: "whats-new", headline: "What’s new in Grok Bot", support: "The latest announcements and releases, in plain English.", cards: [
    { eyebrow: "Nov 11, 2026", title: "Grok Bot 1.0", body: "Team Bots, meetings, initiative." },
    { eyebrow: "Nov 30, 2026", title: "Cursor → Grok Build", body: "The same product, renamed." },
    { eyebrow: "Oct 12, 2026", title: "The X Subscription", body: "One plan for Grok, Bot and Build." },
    { eyebrow: "Dec 2, 2026", title: "Small business", body: "New connectors for money and ops." },
  ] },
  { file: "features", headline: "Everything a Bot can do", support: "Every feature, with what it does, its limits and its source.", cards: [
    { eyebrow: "Core", title: "Cloud computer", body: "A machine that stays on." },
    { eyebrow: "Automation", title: "Routines", body: "Schedules, events and watches." },
    { eyebrow: "Collaboration", title: "Team Bots", body: "One Bot, a whole team." },
    { eyebrow: "Admin", title: "Approvals", body: "Your yes before it acts." },
  ] },
  { file: "glossary", headline: "Grok Bot terms, defined", support: "Every term you meet, in a sentence or two.", cards: [
    { eyebrow: "Term", title: "Primary Bot", body: "Your front door to every Bot." },
    { eyebrow: "Term", title: "Routine", body: "A job it runs on its own." },
    { eyebrow: "Term", title: "Skill", body: "Instructions for a kind of work." },
    { eyebrow: "Term", title: "Vault", body: "Where secrets are kept." },
  ] },
  { file: "pricing", headline: "What Grok Bot costs", support: "The X Subscription plans that include it, and how usage works.", cards: [
    { eyebrow: "Premium", title: "$30 a month", body: "The cheapest plan with Grok Bot." },
    { eyebrow: "Super", title: "$100 a month", body: "15× the usage of Plus." },
    { eyebrow: "Ultra", title: "$200 a month", body: "50× the usage of Plus." },
    { eyebrow: "Weekly pool", title: "Shared usage", body: "With Grok and Grok Build." },
  ] },
  { file: "skills", headline: "Skills you can copy", support: "Instructions with the apps they need and what they return.", cards: [
    { eyebrow: "Engineering", title: "PR review checklist", body: "A consistent first review." },
    { eyebrow: "Sales", title: "Discovery call prep", body: "A short sheet before each call." },
    { eyebrow: "Support", title: "Reply drafting", body: "Drafts in your voice." },
    { eyebrow: "Content", title: "Style edit", body: "Edits to your house style." },
  ] },
  { file: "routines", headline: "Routines you can copy", support: "Jobs that run on a schedule, an app event or a watch.", cards: [
    { eyebrow: "Schedule", title: "Engineering briefing", body: "Weekdays at 8:00 AM." },
    { eyebrow: "Event", title: "Failed build first look", body: "When main goes red." },
    { eyebrow: "Watch", title: "Competitor pricing", body: "When a page changes." },
    { eyebrow: "Schedule", title: "Weekly cash snapshot", body: "Every Monday morning." },
  ] },
  { file: "collections", headline: "Starter collections", support: "Hand-picked Bots, recipes and connectors for common goals.", cards: [
    { eyebrow: "Collection", title: "Your first week", body: "Read-and-report jobs first." },
    { eyebrow: "Collection", title: "Founder’s desk", body: "Research, pipeline, cash." },
    { eyebrow: "Collection", title: "Engineering team", body: "Briefings and CI triage." },
    { eyebrow: "Collection", title: "Support desk", body: "Triage and drafted replies." },
  ] },
  { file: "team-bots", headline: "Team Bots", support: "One shared Bot for the whole team: sharing, roles and privacy.", cards: [
    { eyebrow: "Sharing", title: "People or groups", body: "Share with who needs it." },
    { eyebrow: "Privacy", title: "Private chats", body: "Your chat stays yours." },
    { eyebrow: "Where", title: "Slack and Teams", body: "Where the team already is." },
    { eyebrow: "Roles", title: "Owner, Manager", body: "And Collaborator." },
  ] },
  { file: "pages", headline: "Grok Bot Pages", support: "Live documents and dashboards your Bot builds and keeps current.", cards: [
    { eyebrow: "Live", title: "Dashboards", body: "Kept current by your Bot." },
    { eyebrow: "Sharing", title: "Viewer access", body: "For the people you add." },
    { eyebrow: "Actions", title: "Buttons", body: "That ask your Bot to act." },
    { eyebrow: "Docs", title: "Documents", body: "Reports and briefs." },
  ] },
  { file: "templates", headline: "Templates & the Marketplace", support: "Share a Bot’s setup, or start from someone else’s.", cards: [
    { eyebrow: "Import", title: "Add to Grok Bot", body: "Copies the setup to a new Bot." },
    { eyebrow: "Share", title: "Template links", body: "Configuration, not your data." },
    { eyebrow: "Browse", title: "Marketplace", body: "Bots by category." },
    { eyebrow: "Check", title: "Before you add", body: "Which apps it asks for." },
  ] },
  { file: "security", headline: "Security & privacy", support: "Approvals, Vault, local execution and admin controls, in plain English.", cards: [
    { eyebrow: "Approvals", title: "Your yes first", body: "For risky actions." },
    { eyebrow: "Secrets", title: "Vault", body: "Credentials kept apart." },
    { eyebrow: "Teams", title: "Admin controls", body: "SSO, roles, audit." },
    { eyebrow: "Checklist", title: "Before you connect", body: "This guide’s advice." },
  ] },
  { file: "troubleshooting", headline: "Troubleshooting", support: "Fixes by symptom: sign-in, limits, apps, routines and Team Bots.", cards: [
    { eyebrow: "Symptom", title: "Can’t sign in", body: "Accounts and plans." },
    { eyebrow: "Symptom", title: "Out of usage", body: "The weekly pool." },
    { eyebrow: "Symptom", title: "App won’t connect", body: "Connectors and plugins." },
    { eyebrow: "Symptom", title: "Routine didn’t run", body: "Triggers and limits." },
  ] },
  { file: "developers", headline: "Building for Grok Bot", support: "MCP servers, skills, plugins, deep links and this guide’s data.", cards: [
    { eyebrow: "Protocol", title: "MCP", body: "Custom and private servers." },
    { eyebrow: "Format", title: "SKILL.md", body: "Reusable instructions." },
    { eyebrow: "Package", title: "Plugins", body: "Skills, servers and hooks." },
    { eyebrow: "Data", title: "JSON API", body: "Bots, plugins, releases." },
  ] },
  { file: "compare", headline: "Grok Bot, Grok, Grok Build or the API?", support: "Which one to use for what, from the official docs.", cards: [
    { eyebrow: "Always on", title: "Grok Bot", body: "Helpers that keep working." },
    { eyebrow: "Chat", title: "Grok", body: "Answers when you ask." },
    { eyebrow: "Code", title: "Grok Build", body: "Formerly Cursor." },
    { eyebrow: "Developers", title: "Grok API", body: "Models in your own apps." },
  ] },
  { file: "jobs", headline: "56 jobs you could hand over", support: "Practical work across nine areas, each marked with how closely to watch it.", cards: [
    { eyebrow: "Everyday", title: "Inbox helper", body: "Sorts and drafts. You send." },
    { eyebrow: "Sales", title: "Company research", body: "A briefing before you speak." },
    { eyebrow: "Marketing", title: "Watching rivals", body: "What competitors launch." },
    { eyebrow: "Money", title: "Expenses", body: "The weekly summary, receipts filed." },
  ] },
  { file: "trust-and-cost", headline: "What to trust Grok Bot with", support: "What it can run alone, what to review, what waits for your yes, and what it costs.", cards: [
    { eyebrow: "Level 1", title: "Hand over", body: "Low-risk, easy to undo." },
    { eyebrow: "Level 2", title: "Review", body: "It drafts, you read." },
    { eyebrow: "Level 3", title: "Approve", body: "Nothing happens until you say yes." },
    { eyebrow: "Cost", title: "Stay predictable", body: "Plans, pool and spending caps." },
  ] },
  { file: "avatar-system", headline: "The avatar system", support: "One simple shape, two eyes. How every helper gets a face.", cards: [
    { eyebrow: "Body", title: "20 shapes", body: "Circle to egg." },
    { eyebrow: "Colour", title: "12 colours", body: "Ink to cream." },
    { eyebrow: "Face", title: "16 expressions", body: "Neutral, attentive, surprised…" },
    { eyebrow: "Motion", title: "15 animations", body: "States that show status." },
  ] },
  { file: "sources", headline: "Sources & methodology", support: "Where every fact in this guide comes from, and how official and community material are kept apart.", cards: [
    { eyebrow: "Official", title: "SpaceXSI", body: "Product pages, docs and news." },
    { eyebrow: "Community", title: "Projects & directories", body: "Labelled as not SpaceXSI’s." },
    { eyebrow: "Outside", title: "Outside review", body: "Checked against official pages." },
    { eyebrow: "Method", title: "Checked and dated", body: "Prices and limits change." },
  ] },
  { file: "search", headline: "Search the guide", support: "Pages, Bots, plugins, recipes, terms and releases.", cards: [] },
];

function fontFaces(): string {
  const chunks = path.join(ROOT, ".next/static/chunks");
  const css = readdirSync(chunks).filter((f) => f.endsWith(".css")).map((f) => readFileSync(path.join(chunks, f), "utf8")).join("\n");
  const faces = css.match(/@font-face\{[^}]*Bricolage Grotesque[^}]*\}/g) ?? [];
  if (faces.length === 0) throw new Error("Bricolage Grotesque not found in .next; run `npm run build` first.");
  return faces.map((f) => f.replace(/url\(\.\.\/media\/([^)]+)\)/g, (_, file) => `url(${pathToFileURL(path.join(ROOT, ".next/static/media", file)).href})`)).join("\n");
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function html(og: Og, faces: string, logo: string): string {
  const cards = og.cards
    .map((c) => `<div class="card"><p class="eb"><span></span>${esc(c.eyebrow)}</p><p class="t">${esc(c.title)}</p><p class="b">${esc(c.body)}</p></div>`)
    .join("");
  const wide = og.cards.length === 0;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
${faces}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#fafafa;font-family:"Bricolage Grotesque",sans-serif;color:#0a0a0a;display:flex;align-items:center;padding:0 48px;gap:40px}
.left{flex:${wide ? "1" : "0 0 520px"};display:flex;flex-direction:column}
img{width:64px;height:64px;border-radius:16px}
h1{font-size:${wide ? 92 : 66}px;line-height:.98;letter-spacing:-.045em;font-weight:800;margin-top:64px}
.s{font-size:27px;line-height:1.3;margin-top:28px;color:#222;max-width:500px}
.rule{width:58px;height:4px;background:#1d5cf5;border-radius:2px;margin-top:44px}
.grid{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:16px}
.card{background:#fff;border:1px solid #e6e6e6;border-radius:12px;padding:26px 24px;min-height:200px}
.eb{font-size:14px;letter-spacing:.08em;text-transform:uppercase;color:#555;display:flex;align-items:center;gap:10px}
.eb span{width:9px;height:9px;border-radius:50%;background:#1d5cf5;display:inline-block}
.t{font-size:26px;font-weight:700;letter-spacing:-.02em;margin-top:18px;line-height:1.1}
.b{font-size:18px;color:#555;margin-top:12px;line-height:1.35}
</style></head><body><div class="left"><img src="${logo}" alt=""><h1>${esc(og.headline)}</h1><p class="s">${esc(og.support)}</p><div class="rule"></div></div>${wide ? "" : `<div class="grid">${cards}</div>`}</body></html>`;
}

const only = process.argv.slice(2);
const faces = fontFaces();
const logo = pathToFileURL(path.join(ROOT, "public/android-chrome-192x192.png")).href;
const tmp = path.join(ROOT, ".next/og-tmp.html");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const og of OGS) {
  if (only.length && !only.includes(og.file)) continue;
  writeFileSync(tmp, html(og, faces, logo));
  await page.goto(pathToFileURL(tmp).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(ROOT, "public/og", `${og.file}.png`) });
  console.log(`public/og/${og.file}.png`);
}
await browser.close();
