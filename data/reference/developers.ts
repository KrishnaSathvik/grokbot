import type { ReferenceDoc } from "@/lib/content/types";

const DOCS = "https://docs.grok.com/grok-bot";
const BUILD = "https://docs.grok.com/build";

/**
 * /developers — MCP, custom connectors, skills, the plugin registry, deep
 * links, inference hooks, and this site's own open data endpoints.
 * Product facts come from the official docs and repo README in `sources`.
 */
export const DEVELOPERS_DOC: ReferenceDoc = {
  href: "/developers",
  eyebrow: "Developers",
  title: "Building for Grok Bot: MCP, skills, plugins and deep links",
  seoTitle: "Grok Bot for Developers: MCP, Skills, Plugins, Deep Links",
  description:
    "Grok Bot’s MCP support, custom and private servers, the SKILL.md format, the official plugin registry, deep links, inference hooks and this guide’s open data.",
  ogTitle: "Grok Bot for developers",
  ogDescription:
    "MCP support, custom connectors, skills, the plugin registry, deep links, inference hooks and this guide’s JSON endpoints.",
  intro:
    "Grok Bot is extended in three main ways: connected apps built on the Model Context Protocol (MCP), skills that package instructions, and links that open the app from elsewhere. This page collects the technical details from the official docs in one place, separates the Grok Bot plugin marketplace from the Grok Build plugin registry on GitHub, and documents the open data this guide publishes.",
  checkedAt: "2026-12-08",
  sections: [
    {
      id: "mcp-support",
      title: "MCP support in Grok Bot",
      blocks: [
        {
          type: "p",
          text: "Grok Bot connects to external services and plugins through MCP, and the official MCP support page lists what is and isn’t supported. A connected app is available to every Bot on your account, and OAuth tokens stay on the connector backend; they are never exposed to the Bot’s computer.",
        },
        { type: "h3", text: "Transports" },
        {
          type: "table",
          headers: ["Transport", "Status", "Notes"],
          rows: [
            ["Streamable HTTP", "Supported", "Default for remote servers. Outbound requests come from published static egress IPs (https://cursor.com/docs/ips.json)."],
            ["HTTP + SSE (legacy)", "Supported", "Fallback for servers that answer Streamable HTTP with legacy SSE."],
            ["stdio (local command)", "Supported", "Runs on the Bot’s cloud computer and is available to every Bot on your account. Interactive MCP App cards need a remote HTTP server."],
          ],
        },
        { type: "h3", text: "Authentication" },
        {
          type: "table",
          headers: ["Method", "Status", "Notes"],
          rows: [
            ["OAuth 2.1 + PKCE + refresh tokens", "Supported", "Pre-registered clients (Client ID / Client Secret) and Dynamic Client Registration."],
            ["Client ID Metadata Document (CIMD)", "Supported", "For OAuth servers that identify clients by a metadata document URL."],
            ["Static Bearer tokens and custom headers", "Supported", "Through custom connector headers or plugin ${VAR} variables."],
            ["Multi-org and multi-account", "Supported", "Each plugin instance keeps an isolated credential slot and OAuth client."],
          ],
        },
        { type: "h3", text: "Protocol primitives" },
        {
          type: "table",
          headers: ["Capability", "Status", "Notes"],
          rows: [
            ["Tools (tools/list, tools/call)", "Supported", "structuredContent, outputSchema, annotations such as readOnlyHint, and _meta.ui.visibility ([\"app\"] hides app-only tools from the model)."],
            ["Resources (resources/read for ui://)", "Supported for MCP Apps", "Loads ui:// HTML documents (text/html;profile=mcp-app, up to 8 MiB). General resources/list browsing isn’t exposed as a model tool."],
            ["Elicitation (elicitation/create)", "Supported", "Confirm and form elicitations render as in-chat approval cards; URL-mode elicitation works over Streamable HTTP."],
            ["Prompts (prompts/list, prompts/get)", "Not exposed", "Package reusable instructions as plugin skills instead."],
            ["Sampling (sampling/createMessage)", "Not supported", "—"],
            ["Subscriptions and MCP events", "Not yet supported", "Planned post-beta, per the docs."],
          ],
        },
      ],
    },
    {
      id: "mcp-apps-and-debugging",
      title: "Interactive MCP Apps and debugging",
      blocks: [
        {
          type: "p",
          text: "Remote MCP servers can draw interactive HTML cards inline in chat using the MCP Apps (ui://) protocol or OpenAI Apps SDK metadata. Cards run in a sandboxed iframe with allow-scripts.",
        },
        {
          type: "ul",
          items: [
            "Lifecycle: ui/initialize, ui/notifications/tool-input and ui/notifications/tool-result deliver arguments, results and _meta to the frame.",
            "Sizing: cards render full width and grow to the height they report through ui/notifications/size-changed.",
            "CSP: public https:// and wss:// origins in connectDomains, resourceDomains, frameDomains and baseUriDomains are honored, plus camera, microphone, geolocation, clipboardWrite and prefersBorder.",
            "App-initiated tools/call is scoped to the card’s own server and tools declared with visibility [\"app\"]. Read-only tools can run without a click; write calls need a recent user click.",
            "ui/message prefills the message box after a click without sending. ui/open-link opens http(s) links after a click.",
            "Display mode is inline only; fullscreen and picture-in-picture aren’t supported.",
            "The OpenAI Apps SDK shim supports window.openai and openai/outputTemplate; global openai/ui.entrypoints aren’t supported.",
          ],
        },
        { type: "h3", text: "Tracing and logs" },
        {
          type: "ul",
          items: [
            "Every tool call carries gen_ai.conversation.id (a 64-character per-conversation ID) and gen_ai.tool.call.id in params._meta.",
            "Turn on Developer mode in desktop settings to inspect MCP calls, skill loads, failure reasons and redacted connector logs under View logs.",
            "On Enterprise, Action Recording with OpenTelemetry Export includes MCP tool-call timing and status.",
          ],
        },
      ],
    },
    {
      id: "custom-servers-and-private-networks",
      title: "Custom MCP servers and private networks",
      blocks: [
        { type: "h3", text: "Add a custom connector" },
        {
          type: "ul",
          items: [
            "In the desktop app, choose Add a custom connector at the bottom of Connect apps and enter a Name.",
            "Remote HTTPS takes a Server URL, optional HTTP headers and an optional OAuth Client ID (a Client secret field appears once you enter one).",
            "Command takes a Command and its Arguments; it runs on the Bot’s computer and is available to your other Bots too.",
            "Choose Add plugin to save. If your team’s MCP policy blocks the server, it can’t be saved.",
            "You can also ask a Bot to add a server by URL or command. Adding a server on a private network, or one with a private certificate authority, asks for your approval first.",
            "A custom connector you added yourself has no shareable plugin link.",
          ],
        },
        { type: "h3", text: "Reaching servers that aren’t on the public internet" },
        {
          type: "table",
          headers: ["Method", "Use it when", "Notes from the docs"],
          rows: [
            ["Connect Tailscale", "Your team uses Tailscale", "Recommended. A team admin connects the tailnet once; each member signs in their own Grok Bot device. Their Bots’ MCP servers on the tailnet connect through that device. Devices carry the custom:grokbot node attribute."],
            ["Route traffic through a desktop", "A site must see a member’s own IP", "Does not open your private network: sites resolving to private or VPN addresses stay blocked unless allowed for your organization."],
            ["Team Setup Scripts (Enterprise)", "You use another client, such as Cloudflare Tunnel", "A pattern you operate. Scripts run on every team computer at start and about daily; credentials belong in Team Secrets."],
          ],
        },
        { type: "h3", text: "Admin policies that affect your server" },
        {
          type: "ul",
          items: [
            "Grok Bot inherits the team’s connector policy, set on the dashboard’s Plugins & MCPs page. The MCP allowlist is Enterprise only. Admins can’t push connectors to members.",
            "Remote MCP servers are reached from the service’s own servers, so a network allowlist covers them only when Apply to MCP servers is on. Then a server must match Allowed destinations, checked by the hosts it calls.",
            "A blocked-sites list also applies to MCP: a remote server on a blocked site is refused without Apply to MCP servers.",
            "Some vendors restrict their MCP endpoints to their own administrators, which can cause permission errors for regular members.",
          ],
        },
      ],
    },
    {
      id: "skills",
      title: "Skills and the SKILL.md format",
      blocks: [
        {
          type: "p",
          text: "In Grok Bot, a skill is a reusable set of instructions for a task. You usually create one by asking a Bot to save a process it just ran. Private skills are one library shared by all your Bots, and packaged skills arrive through Connect apps. To publish a skill to your team, it needs a description, because teammates and their Bots use the description to decide when it applies.",
        },
        {
          type: "p",
          text: "Packaged skills follow the Agent Skills open standard, documented in the Grok Build docs. A skill is a folder whose name matches the skill and which contains a SKILL.md file with YAML frontmatter, then markdown instructions.",
        },
        {
          type: "table",
          headers: ["Frontmatter field", "Required", "Meaning (Grok Build Agents Window docs)"],
          rows: [
            ["name", "Yes", "Lowercase letters, numbers and hyphens. Must match the parent folder name."],
            ["description", "Yes", "What the skill does and when to use it. The agent uses it to decide relevance."],
            ["paths", "No", "Glob patterns that scope the skill to matching files."],
            ["disable-model-invocation", "No", "When true, the skill is used only when invoked explicitly by name."],
            ["icon, color", "No", "Badge styling when the skill backs a Custom Mode."],
            ["metadata", "No", "Arbitrary key-value data."],
          ],
        },
        {
          type: "ul",
          items: [
            "Optional folders: scripts/ for executable code, references/ for documents loaded on demand, assets/ for templates and data.",
            "Keep SKILL.md focused and move detail into references/, so the agent loads it only when needed.",
            "The Grok Build Terminal UI accepts a slightly different field set (for example when-to-use, argument-hint and user-invocable). Check the page for the surface you target.",
            "A useful skill, per the Grok Bot docs, states when to use it, required inputs and access, the sequence of work, how to validate, what to return and what needs approval.",
          ],
        },
      ],
    },
    {
      id: "plugin-registry",
      title: "Plugins and the official plugin registry",
      blocks: [
        {
          type: "p",
          text: "Two catalogs are easy to confuse. Grok Bot’s own plugin marketplace is what you browse in Connect apps and on grok.com; each listing can be opened with an x.ai/bot/plugin link. Separately, the open plugin registry for Grok Build lives on GitHub at github.com/xai-org/plugin-marketplace. Its README calls it “the official catalog of plugins for Grok Build”, and it accepts pull requests.",
        },
        { type: "h3", text: "Repo layout" },
        {
          type: "table",
          headers: ["Path", "Purpose"],
          rows: [
            [".grok-plugin/marketplace.json", "The catalog index and source of truth. Every plugin needs an entry here."],
            [".grok-plugin/plugin-index.json", "Generated component catalog. Never hand-edit it."],
            ["plugins/", "First-party plugins, authored and maintained by the catalog’s owner."],
            ["external_plugins/", "Third-party plugins, vendored locally (or referenced remotely instead)."],
          ],
        },
        { type: "h3", text: "What a plugin can contain" },
        {
          type: "table",
          headers: ["Component", "Location"],
          rows: [
            ["Skills", "skills/ (SKILL.md files)"],
            ["Commands", "commands/"],
            ["Agents (subagents)", "agents/"],
            ["Hooks", "hooks/hooks.json"],
            ["MCP servers", ".mcp.json"],
            ["LSP servers", ".lsp.json"],
          ],
        },
        {
          type: "p",
          text: "An optional plugin.json manifest adds metadata or overrides component paths.",
        },
        { type: "h3", text: "Catalog format" },
        {
          type: "ul",
          items: [
            "marketplace.json holds name, description, owner and a plugins array.",
            "Each entry needs name (a kebab-case id) and source. description is recommended. Optional: category, homepage, keywords, domains (hosts that suggest the plugin when pasted), version, author and tags.",
            "Remote sources point at an upstream git URL and must pin a full 40-character lowercase commit sha. Grok Build re-checks the pin after cloning, so a force-push upstream can’t silently ship new code.",
            "Local sources use {\"type\": \"local\", \"path\": \"./plugins/<name>\"}.",
            "After adding or updating an entry, regenerate the index with python3 scripts/generate-plugin-index.py and validate with python3 scripts/validate-catalog.py, then open a PR. CI checks the index and code-owner review is required.",
          ],
        },
        {
          type: "quote",
          text: "Third-party plugins listed here or other third-party materials are solely developed or provided by their respective authors, not xAI. xAI does not author, control, endorse, or verify third-party plugins or materials… plugins or materials may execute code and access data on your system — install and use them at your own risk.",
        },
        {
          type: "p",
          text: "That warning is from the repository README. Our advice: read a plugin’s source at its pinned commit before installing it, and apply the same caution to third-party connectors in Grok Bot.",
        },
      ],
    },
    {
      id: "deep-links",
      title: "Deep links",
      blocks: [
        {
          type: "p",
          text: "A deep link opens Grok Bot on desktop or phone from a shortcut, note or another app. The app must be installed and signed in.",
        },
        {
          type: "table",
          headers: ["Link", "What it does"],
          rows: [
            ["grokbot://app/v1/prompt?id=<bot-id>&text=<message>", "Opens the Bot’s chat with text (up to 1,000 characters) in the message box. It’s added only if the box is empty and isn’t sent until you send it. Without id, it uses your primary Bot."],
            ["https://x.ai/bot/plugin/<plugin-id>", "Opens a marketplace plugin so you can add it and sign in. On Mac or Windows it opens the desktop app with Add ready; on a phone with the app, choose Authorize; elsewhere the page shows Add to Grok Bot."],
            ["grokbot://app/v1/plugin/add?id=<plugin-id>", "App link for a plugin only your team can see."],
          ],
        },
        {
          type: "ul",
          items: [
            "Find a Bot’s ID at the end of its link: click the Bot’s name, choose Share, then Copy link.",
            "URL-encode text, for example %20 for a space.",
            "Get a plugin’s link from Connect apps on desktop with Share.",
          ],
        },
      ],
    },
    {
      id: "inference-hooks",
      title: "Inference hooks (Enterprise)",
      blocks: [
        {
          type: "p",
          text: "Inference hooks are a beta for all Enterprise teams. Before each governed model request, the service sends your HTTPS endpoint a signed frame with the conversation so far and waits for an allow or deny verdict. With Validate Tool Calls on, it also sends the tool calls in each model response before they run.",
        },
        { type: "h3", text: "Endpoint requirements" },
        {
          type: "ul",
          items: [
            "An https:// URL on port 443, publicly routable, with a certificate from a public CA. Private, loopback and carrier-grade NAT addresses are refused.",
            "No redirects or reverse-tunnel hosts. No credentials, query string or fragment in the URL (2,048 characters max); put credentials in custom headers, which are stored encrypted.",
            "Up to 16 custom headers. Values are write-only, and changing the URL clears them.",
            "Every request is signed with Standard Webhooks headers (webhook-id, webhook-timestamp, webhook-signature) using an HMAC-SHA256 secret that starts with whsec_ and is shown once.",
          ],
        },
        { type: "h3", text: "Verdict format" },
        {
          type: "ul",
          items: [
            "Answer HTTP 200 with JSON: action (allow or deny), optional deny_reason (shown to the member, truncated to 500 characters) and optional reference_id (recorded in the audit log).",
            "Anything else, a timeout, or a body over 64 KiB is a failed check, not a deny.",
            "Verdict Timeout accepts 1 to 10,000 ms and defaults to 5,000.",
          ],
        },
        {
          type: "table",
          headers: ["Mode", "On a deny", "When the check fails"],
          rows: [
            ["Shadow Mode (default)", "Lets the request through", "Lets the request through"],
            ["Allow the Request", "Blocks", "Lets it through uninspected (fails open)"],
            ["Block the Request", "Blocks", "Blocks (fails closed)"],
          ],
        },
        {
          type: "p",
          text: "Coverage limits: system prompts, tool definitions and hidden reasoning never go to your endpoint, and hooks cover Grok Bot only, not other Grok Build surfaces. Hooks judge inputs and proposed tool calls, not what a tool then does, so keep the network policy and Auto Review in place.",
        },
      ],
    },
    {
      id: "use-this-guides-data",
      title: "Use this guide’s data",
      blocks: [
        {
          type: "p",
          text: "This site publishes its own data as static files you can read without a key. They are regenerated when the site is rebuilt, not updated live, so treat each file as a snapshot from the last build. The Bot and plugin data is copied from the official marketplace, and every record links back to its official listing; the official marketplace is the source of truth.",
        },
        {
          type: "table",
          headers: ["Endpoint", "What it contains"],
          rows: [
            ["/api/v1/index.json", "A directory of the other endpoints."],
            ["/api/v1/bots.json", "Bot Marketplace listings, with links to each official listing."],
            ["/api/v1/plugins.json", "Plugin and connector listings, with links back to the official marketplace."],
            ["/api/v1/releases.json", "Release notes this guide tracks, with links to the official changelog."],
            ["/api/v1/recipes.json", "This guide’s skill and routine recipes (our own wording, labelled as advice)."],
            ["/api/v1/jobs.json", "This guide’s catalog of jobs you can give a Bot."],
            ["/rss.xml", "An RSS feed of new posts and updates."],
            ["/llms.txt", "A plain-text map of the site for AI tools and crawlers."],
          ],
        },
        {
          type: "ul",
          items: [
            "This is an independent guide, not an official API. Field names may change between rebuilds.",
            "When you reuse marketplace data, keep the link to the official listing so readers can check the current version.",
            "Product facts on this site carry official source links; follow them rather than treating our copy as authoritative.",
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "MCP support", href: `${DOCS}/mcp` },
    { label: "Use the computer and apps", href: `${DOCS}/computer-and-apps` },
    { label: "Connect to private networks", href: `${DOCS}/private-networks` },
    { label: "Grok Bot security (MCP servers and the network policy)", href: `${DOCS}/security` },
    { label: "Grok Bot for teams and enterprises", href: `${DOCS}/teams-and-enterprises` },
    { label: "Skills and routines", href: `${DOCS}/skills-routines-and-automations` },
    { label: "Agent skills (Grok Build Agents Window)", href: `${BUILD}/agents-window/skills` },
    { label: "Skills, plugins & marketplaces (Grok Build Terminal UI)", href: `${BUILD}/features/skills-plugins-marketplaces` },
    { label: "xai-org/plugin-marketplace README", href: "https://github.com/xai-org/plugin-marketplace" },
    { label: "Grok Build Plugin Marketplace announcement", href: "https://grok.com/news/grok-plugin-marketplace" },
    { label: "Deep links", href: `${DOCS}/deep-links` },
    { label: "Grok Bot inference hooks", href: `${DOCS}/inference-hooks` },
  ],
  related: [
    { label: "Plugins", href: "/plugins" },
    { label: "Skills", href: "/skills" },
    { label: "Security & privacy", href: "/security" },
    { label: "Sources", href: "/sources" },
  ],
};
