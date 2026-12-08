import type { ReferenceDoc } from "@/lib/content/types";

const DOCS = "https://docs.grok.com/grok-bot";

/**
 * /security — how Grok Bot keeps work contained, what Bots can reach, and
 * which controls exist for individuals, teams and Enterprise admins.
 * Every product fact is from the official docs listed in `sources`.
 */
export const SECURITY_DOC: ReferenceDoc = {
  href: "/security",
  eyebrow: "Security & privacy",
  title: "Grok Bot security and privacy, in plain English",
  seoTitle: "Grok Bot Security & Privacy: Approvals, Vault, Admin Controls",
  description:
    "How Grok Bot isolates each person’s cloud computer, what Bots can access, how approvals and Vault work, what happens to your data, and what admins control.",
  ogTitle: "Grok Bot security and privacy, explained",
  ogDescription:
    "Isolation, approvals, Vault, data use, Team Bot boundaries and Enterprise controls — from the official docs.",
  intro:
    "Grok Bot does real work on a real computer, so the useful security questions are concrete: whose computer, whose accounts, who says yes, and where the data goes. This page answers them from the official documentation, then ends with this guide’s own setup checklist. The official security pages still use the Cursor name for the account, dashboard and infrastructure behind Grok Bot (Cursor’s coding products were renamed Grok Build on November 30, 2026), so we keep that wording where the docs use it.",
  checkedAt: "2026-12-08",
  sections: [
    {
      id: "computer-and-isolation",
      title: "The Bot’s computer and isolation",
      blocks: [
        {
          type: "p",
          text: "Each person gets one hosted cloud computer. The security FAQ describes it as a dedicated Firecracker microVM with its own kernel, memory and virtual devices. One user cannot reach another user’s computer.",
        },
        {
          type: "p",
          text: "Inside one account, the picture is different. Every Bot you run shares that one computer, including its files, browser sessions, logins and command-line credentials. The docs say plainly: do not use separate Bots as a security boundary.",
        },
        {
          type: "ul",
          items: [
            "Treat any login or file on the computer as available to every Bot you run.",
            "If a workload needs its own computer and credential set, the docs suggest giving it its own user account.",
            "The computer keeps files, browser sessions and anything saved in the browser on a durable disk across sessions. Idle computers hibernate; hibernation is not deletion.",
            "Grok Bot computers run only on hosted cloud computers in the United States. On-premises, inside-your-perimeter and bring-your-own-image deployments are not supported today.",
            "Your own Mac or Windows machine is separate. A Bot runs commands there only if you allow it (see “Credentials, secrets and your own computer” below).",
          ],
        },
        {
          type: "h3",
          text: "Sharing a Bot is not sharing your computer",
        },
        {
          type: "p",
          text: "A public share link lets others copy a Bot’s configuration. It does not share your computer, logins or conversation history. The docs still advise against putting secrets, customer data or internal URLs in a Bot you share.",
        },
      ],
    },
    {
      id: "what-bots-can-access",
      title: "What data Bots can access",
      blocks: [
        {
          type: "p",
          text: "A Bot has no identity or credentials of its own. It acts as the signed-in member, so it can never hold more access than the person it belongs to, and every action stays attributable to a named person. Team-managed connectors are the one exception: they may use team or service-account credentials.",
        },
        {
          type: "table",
          headers: ["What", "Can a Bot use it?", "Detail from the docs"],
          rows: [
            ["Connected apps (connectors)", "Yes, once you connect them", "Apps are account-wide: a connected app is available to every Bot you run. OAuth tokens stay on the connector backend and are never stored on the computer."],
            ["Files and browser sessions on the computer", "Yes, all your Bots", "Shared across your Bot roster because the computer is per user, not per Bot."],
            ["Saved logins in Vault", "Used, not seen", "Filled into the page by reference. The Bot sees which logins are saved, never the password."],
            ["Saved contact info in Vault", "Yes", "Names, addresses, phones and emails, so it can fill shipping and billing details."],
            ["Saved cards in Vault", "Yes, in Grok Bot app chats", "In chats in the Grok Bot app, a Bot can see a saved card’s number and security code so it can type them at checkout."],
            ["Values typed into a Secure Form", "Used, not seen", "Filled straight into the page and never shown to the model."],
            ["API keys entered in a secure secret card", "Used, not seen", "Masked, kept out of the transcript and away from the model."],
            ["Public X posts, profiles, trends", "Yes, built in", "Private X data (DMs, bookmarks, home timeline) needs the X plugin and your own X API credits."],
            ["Your phone’s apps", "Only when you allow it", "Calendar, contacts, location and alarms (plus Reminders and Home on iPhone), only in your own chat with a Bot you own, and only while Grok Bot is open on the phone."],
          ],
        },
        {
          type: "p",
          text: "Blocking an app does not block that service’s website. The connector policy and the network policy are separate layers, and closing the website path needs Network Controls, which is Enterprise only.",
        },
      ],
    },
    {
      id: "approvals",
      title: "Approvals and Auto Review",
      blocks: [
        {
          type: "p",
          text: "Auto Review checks each action a Bot is about to take, such as running a command, using a connected app or using its computer. It is on by default. Most actions run on their own; when one needs your OK, the Bot shows an approval card with the proposed operation and its inputs, and waits.",
        },
        {
          type: "p",
          text: "Auto Review counts only what you asked for in your own messages. Text from somewhere else, such as an email or a web page, doesn’t count as your request. Some cards carry a warning: “This can’t be undone”, “This changes sign-in or security settings” or “This shares your data outside this chat”.",
        },
        {
          type: "h3",
          text: "The buttons, exactly as the docs name them",
        },
        {
          type: "table",
          headers: ["Card", "Buttons", "What they do"],
          rows: [
            ["Standard approval card", "Allow once · Always allow · Deny", "Allow once runs the action and saves nothing. Always allow runs it and saves an Allow rule to your Custom Rules (the card shows “Saved to Custom Rules”). Deny stops it; the Bot won’t try or ask again until you send another message."],
            ["Terminal command", "Allow · Skip · Manage settings", "Manage settings opens your Auto Review settings."],
            ["Paused by one of your Ask first rules", "Allow · Not now · Edit rule", "Edit rule opens your Custom Rules."],
            ["No rule to offer", "Allow (no Always allow)", "Shown instead of Allow once."],
            ["Slack thread", "Allow once · Deny · View details", "Only the person who asked can answer."],
            ["Closed card", "Expired · Always allow next time", "The action didn’t run. Ask the Bot to try again to finish the task."],
          ],
        },
        {
          type: "h3",
          text: "When cards expire",
        },
        {
          type: "ul",
          items: [
            "A card from a chat message waits for an answer and doesn’t expire on a timer.",
            "A card raised by a routine, an incoming message or other background work expires after 30 minutes.",
            "Sending a new message instead of answering closes any open card in that chat. Changing your Auto Review settings also closes open cards.",
          ],
        },
        {
          type: "h3",
          text: "Custom rules",
        },
        {
          type: "p",
          text: "The Auto-review switch is in Settings → General, under Bot (on the phone, in the Bot group of Settings). Under it, Custom rules lets you describe one action in plain words and choose Allow automatically or Ask first.",
        },
        {
          type: "ul",
          items: [
            "Ask first rules always stop matching actions. Allow automatically rules let an action proceed only when the review finds no other reason to stop. If both match, Ask first wins.",
            "Up to 20 Allow automatically rules and 20 Ask first rules, each up to 1,000 characters. With 20 Allow rules already, Always allow on a card replaces your oldest one.",
            "Built-in safety checks always apply, whatever your rules say.",
            "With Auto Review off, the Bot runs actions without checking them first; your rules are hidden and kept.",
            "Rules are saved to your account, so they apply on every desktop and the mobile app.",
          ],
        },
        {
          type: "h3",
          text: "Email the Bot sends from its own address",
        },
        {
          type: "ul",
          items: [
            "Email you ask for in chat goes out once Auto Review allows it, or after you approve a card.",
            "Email from a routine, an incoming message or other work you didn’t start waits as a draft until you press Send.",
            "A forward, or an email with an attachment Auto Review can’t fully read, always waits for your OK.",
          ],
        },
        {
          type: "p",
          text: "Limits to know: an approval controls the proposed action, not work already completed. Auto Review does not review every side effect; memory writes and most settings changes are examples. The docs describe it as model-based and say it should complement, not replace, least privilege and explicit boundaries.",
        },
      ],
    },
    {
      id: "vault-and-secure-sign-in",
      title: "Vault and secure sign-in",
      blocks: [
        {
          type: "p",
          text: "Vault (Settings → Vault, on desktop or phone) holds logins, cards and contact info so Bots can sign in and check out without seeing your passwords. It needs Grok Bot 0.75.2 or later. It covers your whole account: every Bot on your account can use what you save, and you can’t limit an item to one Bot.",
        },
        {
          type: "h3",
          text: "How a Bot signs in",
        },
        {
          type: "ul",
          items: [
            "First a login saved in Vault, then a connected password manager such as 1Password, then a Secure Form that asks you.",
            "A Secure Form names the site it fills, for example “Never shown to your Bot. Filled directly to example.com.” When done it says “Filled into the page. Secret values were never shown to your Bot.”",
            "Check “Securely save to Bot’s vault” on a form to keep the value. Leave it unchecked to use it only for that chat. A form without that checkbox saves straight to Vault.",
            "If you let a Bot choose a password when signing up for a site, Vault generates and saves it, and the Bot never sees it.",
            "For single sign-on, passkeys, CAPTCHAs, approvals on another device, QR codes or bank card checks, the Bot hands you the computer: choose Take over (or Take control on the computer), do that step, then choose I’m done.",
          ],
        },
        {
          type: "h3",
          text: "Payments",
        },
        {
          type: "p",
          text: "A card saved in Vault fills in at checkout without asking you each time, and no setting requires approval for each use. If you want to approve every payment, don’t save the card: leave the save box unchecked on the Secure Form, or remove the card in Settings → Vault. A Bot can also send one order card covering up to 500 card payments; one approval with Pay covers those payments for 24 hours.",
        },
        {
          type: "p",
          text: "Saved values are write-only. Settings → Vault hides passwords and shows only a card’s last four digits. A blank field later is not proof a secret was deleted.",
        },
      ],
    },
    {
      id: "credentials-and-local-computer",
      title: "Credentials, secrets and your own computer",
      blocks: [
        {
          type: "p",
          text: "The rule in the docs is short: never paste a password, one-time code or API key into ordinary chat, a shell command or a file on the computer. Don’t type secrets into a recording when you use Teach a task.",
        },
        {
          type: "table",
          headers: ["Kind of secret", "Where it goes", "Who can use it"],
          rows: [
            ["Website login, card, contact info", "Vault (or a Secure Form)", "Every Bot on your account"],
            ["API key or other secret a Bot asks for", "The secure secret card (choose Save securely)", "Your Bots; the value is never shown to the Bot"],
            ["Key a Team Bot needs", "The Team Bot’s Secrets (name, description, value)", "Used in every teammate’s chat; only the description is visible to the Bot"],
            ["Credential a company setup script needs", "A Team Secret on the Enterprise dashboard", "Setup scripts only; never reaches Bots directly"],
          ],
        },
        {
          type: "p",
          text: "Recover, Reset and computer updates remove installed apps and packages, so a secret typed into a file, shell profile or installed tool can disappear with them. Secrets saved in Vault, the secure card or Team Bot Secrets are separate and survive.",
        },
        {
          type: "h3",
          text: "Commands on your own Mac or Windows machine",
        },
        {
          type: "p",
          text: "Running commands on the computer in front of you is a separate capability with its own setting: Settings → Computer → Your computer → Execution on this computer (shown as Execution on local computer until a desktop is listed). The choices are Ask every time (the default), Always allow and Never allow. The docs recommend Never allow unless a Bot has a specific reason to work on local files.",
        },
        {
          type: "p",
          text: "The first time a Bot asks, the chat shows “Allow Grok Bot and all Bots to run commands on your local computer?” with Always allow, Allow once, Never and Deny once. A team admin can cap this setting for the whole team; the stricter policy applies, and the same cap covers a Bot using apps on your phone.",
        },
      ],
    },
    {
      id: "privacy-and-data",
      title: "Privacy, data use and training",
      blocks: [
        {
          type: "p",
          text: "This section sticks to what the docs say. For contractual detail, the docs point to the current Cursor Privacy Policy, security page and Data Processing Agreement.",
        },
        {
          type: "ul",
          items: [
            "Grok Bot uses Cursor authentication and account data settings. Training opt-out follows the applicable account and privacy settings.",
            "Grok Bot requires cloud data storage, so Legacy Privacy Mode is not supported.",
            "On a team, the team’s privacy mode governs members. With Privacy Mode enabled, customer data is not used for training.",
            "Zero Data Retention follows existing provider agreements: model providers do not keep prompts or outputs. Providers may run abuse and safety classifiers, and flagged data may be stored for investigation.",
            "Grok Bot picks the model for each request: a first-party SpaceXSI model or a third-party model from a provider on the published sub-processor list. There is no model picker, and a team’s model allowlist does not govern Grok Bot.",
            "Chats are stored separately from the computer, so a computer problem does not delete conversation history.",
            "Under the Data Processing Agreement, data is deleted or returned within 30 days of written direction after the service ends. The production control plane has daily encrypted backups replicated to a separate recovery facility.",
            "Grok Bot is covered by a US-only data residency program; when enabled, inference, data processing and storage stay in the US. Enterprise customers enroll through their account team.",
          ],
        },
        {
          type: "h3",
          text: "Deleting things",
        },
        {
          type: "ul",
          items: [
            "Deleting a Bot removes its profile, conversation and routines, but not files or browser sessions on the shared computer.",
            "Deleting your Grok Bot account deletes the underlying Cursor account. It is self-serve and permanent; uninstalling the app does not delete it.",
            "To retire a project, the docs list: pause or delete routines, sign out of websites on the computer, remove connectors and revoke them in the source service, remove sensitive files from /workspace, and hide or delete Bots you no longer need.",
          ],
        },
        {
          type: "p",
          text: "Certifications: the docs state that Anysphere, the company behind Cursor, holds ISO/IEC 27001 and ISO/IEC 42001 certifications issued by Schellman, with Grok Bot in the current ISO scope. Certificates and reports are at trust.cursor.com.",
        },
      ],
    },
    {
      id: "team-bot-boundaries",
      title: "Team Bot boundaries",
      blocks: [
        {
          type: "p",
          text: "A Team Bot is one Bot the whole team talks to, with one set of apps, secrets, skills and files. Each person’s chat with it is private: the owner and Managers can’t read yours, and you can’t read theirs.",
        },
        {
          type: "table",
          headers: ["", "Your own chat, or a Slack DM", "A shared chat (Slack channel, thread, group DM, group chat)"],
          rows: [
            ["Computer", "Your own Grok Bot computer", "One shared computer of the Bot’s own"],
            ["Usage", "Yours", "The person it’s answering"],
            ["Who answers approval cards", "You", "Only the person it’s answering"],
            ["Whose apps", "The owner’s apps; yours only after an Allow card", "The owner’s apps; asks before using yours"],
          ],
        },
        {
          type: "ul",
          items: [
            "In a shared chat the Bot never works on your computer, so nothing on it shows up in a channel.",
            "Your personal Vault isn’t available on Team Bots. A Team Bot can have its own logins under Bot’s accounts, which only managers can see or change.",
            "A shared connector lets everyone use an app through one account, so anyone who talks to the Bot can act as that account. The docs advise sharing only an account that holds nothing sensitive.",
            "When a Collaborator teaches the Bot something for the team, it becomes a suggestion that the owner or a Manager approves. What it learns about you stays in your own chats.",
            "In group chats, only the person whose message the Bot is answering can approve, and group chat cards don’t offer Always allow.",
          ],
        },
      ],
    },
    {
      id: "enterprise-controls",
      title: "Enterprise controls",
      blocks: [
        {
          type: "p",
          text: "Many admin controls are Enterprise only and do not appear for self-serve Teams. The docs list among them: the organization-wide enable switch, Network Controls, Team Setup Scripts, Team Secrets, Action Recording, Allow Local Egress Routing, Allow Sudo on Bot Computers, Enforce Auto-review with team rules, Inference Hooks, computer management, audit logs, OpenTelemetry Export, the MCP allowlist and SCIM.",
        },
        {
          type: "h3",
          text: "Identity and access (SSO and SCIM)",
        },
        {
          type: "ul",
          items: [
            "Members sign in with their Cursor account, so existing SSO applies. SAML 2.0 SSO works with Okta, Microsoft Entra, Google Workspace and OneLogin, and can be required for all members.",
            "There is no separate Grok Bot app in Okta or Entra ID. Widen assignment on the existing Cursor app; users outside it see “User is not assigned to this application”.",
            "SCIM 2.0 provisioning and deprovisioning is Enterprise only. With SCIM, removing a user in your identity provider removes them from the team.",
            "The Bot’s computer runs Linux and isn’t enrolled in MDM, so managed-device or compliant-device rules fail in its browser. The identity guide explains how to add a narrowly scoped rule (Okta: Other Desktop platform; Entra: a Linux-only Conditional Access policy) instead of turning device checks off company-wide. Okta FastPass works only after you set up Okta Verify on the computers.",
          ],
        },
        {
          type: "h3",
          text: "Network policy and private networks",
        },
        {
          type: "table",
          headers: ["Network Controls mode", "Effect"],
          rows: [
            ["Allow All Network Access", "All destinations. Teams without a policy get this."],
            ["Allow All Sites Except These", "Everything except up to 50 blocked hostnames (team and group lists combined). Best effort, not a security boundary: bare IPs get through and WebSearch isn’t filtered."],
            ["Defaults + Team Allowlist", "Default destinations plus your list."],
            ["Team Allowlist Only", "Only your list, plus what a computer needs to function."],
          ],
        },
        {
          type: "ul",
          items: [
            "Remote MCP servers are reached from the service’s own servers, so an allowlist doesn’t cover them until you turn on Apply to MCP servers. It is off by default and also checks built-in connectors by the hosts they call.",
            "Computers use shared static egress IP ranges. Dedicated per-customer IPs are not available.",
            "To reach private systems: connect a company tailnet with Tailscale (nothing installed on team computers), let a member route traffic through their desktop, or install your own networking client with Team Setup Scripts (Enterprise). Setup-script credentials belong in Team Secrets, never in the script text.",
          ],
        },
        {
          type: "h3",
          text: "TLS-inspecting proxies",
        },
        {
          type: "p",
          text: "If members sit behind Zscaler or a similar gateway, computer setup can hang while chat still works. The fix in the docs: allow the listed domains, including both *.cursorvm.com and *.*.cursorvm.com, exempt them from TLS inspection and response buffering, and apply the exception to every profile, including off-network ones.",
        },
        {
          type: "h3",
          text: "Inference hooks",
        },
        {
          type: "p",
          text: "Inference hooks (beta, all Enterprise teams) send each Grok Bot model request, signed, to an AI security server your organization runs or uses through a vendor. Your server returns allow or deny before the model runs, and can optionally check tool calls before they run. New setups start in Shadow mode, which records denials in the audit log without blocking. Hooks check model inputs, not actions as they run, so the docs say to keep the network policy and Auto Review in place.",
        },
        {
          type: "h3",
          text: "Managed computers, logging and enforcement",
        },
        {
          type: "ul",
          items: [
            "Manage Member Computers and Data lets admins Recreate or Terminate computers in bulk, Delete VMs and Data (up to 1,000 members per operation) or Delete All Grok Bot Data (up to 100). Deletions can’t be undone and are recorded in the Audit Log.",
            "Terminating a computer ends current work but does not remove access. To remove access, remove the member or turn off their group’s access, and revoke sessions in your identity provider.",
            "Retention Period for Computers can delete inactive computers after 30 to 365 days without a message. It is off by default and gives members no warning.",
            "Audit logs cover admin, security and authentication events plus Grok Bot events such as Bot creation and routines. Action Recording (off by default) keeps Bot actions for 90 days and can be exported with OpenTelemetry.",
            "Admins can enforce Auto-review and add team rules that every member inherits; members can only add stricter rules on top.",
          ],
        },
      ],
    },
    {
      id: "security-faq",
      title: "Security FAQ",
      blocks: [
        {
          type: "p",
          text: "Short answers to the questions the official security FAQ says reviews ask most often.",
        },
        { type: "h3", text: "How are users isolated from each other?" },
        {
          type: "p",
          text: "Each user gets a dedicated Firecracker microVM. One user cannot reach another’s computer, but all of one user’s Bots share theirs.",
        },
        { type: "h3", text: "Can admins push connectors to members?" },
        {
          type: "p",
          text: "No. The connector policy allows or blocks servers. Mandatory or default-on connectors are not available.",
        },
        { type: "h3", text: "If we block an app, can a Bot still reach the website?" },
        {
          type: "p",
          text: "Yes. Closing the website path takes Network Controls, which is Enterprise only.",
        },
        { type: "h3", text: "Why do some websites block Bots?" },
        {
          type: "p",
          text: "Some services flag datacenter IP addresses. The shared egress ranges are available from your account team if you want to allowlist them on your own services.",
        },
        { type: "h3", text: "Can we restrict which models Grok Bot uses?" },
        {
          type: "p",
          text: "No. The team model allowlist does not govern Grok Bot, and there is no model picker. If your contract restricts subprocessors, the docs say to contact your account team.",
        },
        { type: "h3", text: "Can we install our own security tooling on team computers?" },
        {
          type: "p",
          text: "Enterprise admins can, through Team Setup Scripts. Grok Bot does not ship a built-in customer-facing EDR feed.",
        },
        { type: "h3", text: "Why do members have to sign in to company tools again?" },
        {
          type: "p",
          text: "Sign-in sessions inside the computer can drop when it is recreated, for example after an image update or an admin recreate.",
        },
        { type: "h3", text: "Can our security tooling see what Grok Bot sends to models?" },
        {
          type: "p",
          text: "Yes, with inference hooks (Enterprise beta). The docs state that frames sent to your hook are discarded once the verdict arrives and aren’t written to Cursor’s databases or logs.",
        },
      ],
    },
    {
      id: "checklist",
      title: "This guide’s security checklist",
      blocks: [
        {
          type: "p",
          text: "This is our advice, not a product setting. It turns the docs’ least-privilege guidance into a starting routine you can actually follow.",
        },
        {
          type: "ul",
          items: [
            "Start with read-only tasks and draft outputs. Add write access one app at a time once the drafts are right.",
            "Put each boundary in the request: what the Bot may change, and where it must stop and show you the current value, proposed value and expected impact.",
            "Add narrow Ask first rules for sending, publishing, paying, deleting, changing permissions and production changes. Avoid broad Allow rules such as “allow everything in the browser”.",
            "Keep Execution on this computer at Never allow unless a task truly needs local files.",
            "Don’t save a card in Vault if you want to approve every purchase.",
            "Never paste passwords, codes or API keys into chat. Use Vault, a Secure Form or the secure secret card.",
            "Treat your Bots as one trust zone. Sign out of services and delete sensitive files from /workspace when a project ends.",
            "On a Team Bot, add only apps, secrets and files everyone it’s shared with may use, and share an account only if it holds nothing sensitive.",
            "Turn on notifications for Bots that run routines, so background approvals don’t expire unseen after 30 minutes.",
            "Review connected apps and active routines regularly, and pause a routine when its source system changes.",
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Grok Bot security", href: `${DOCS}/security` },
    { label: "Grok Bot security FAQ", href: `${DOCS}/security-faq` },
    { label: "Approvals, security, and privacy", href: `${DOCS}/approvals-security-and-privacy` },
    { label: "Vault and secure sign-in", href: `${DOCS}/vault` },
    { label: "Configure identity and access", href: `${DOCS}/identity-and-access` },
    { label: "Connect to private networks", href: `${DOCS}/private-networks` },
    { label: "Configure TLS-inspecting proxies", href: `${DOCS}/proxies` },
    { label: "Grok Bot inference hooks", href: `${DOCS}/inference-hooks` },
    { label: "Manage Grok Bot computers", href: `${DOCS}/computers` },
    { label: "Team Bots", href: `${DOCS}/team-bots` },
    { label: "Use the computer and apps", href: `${DOCS}/computer-and-apps` },
    { label: "Grok Bot for mobile", href: `${DOCS}/mobile` },
    { label: "Frequently asked questions", href: `${DOCS}/faq` },
  ],
  related: [
    { label: "Trust & cost", href: "/trust-and-cost" },
    { label: "Team Bots", href: "/team-bots" },
    { label: "Troubleshooting", href: "/troubleshooting" },
    { label: "Developers", href: "/developers" },
  ],
};
