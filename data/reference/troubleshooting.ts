import type { ReferenceDoc } from "@/lib/content/types";

const DOCS = "https://docs.grok.com/grok-bot";
const XSUB = "https://docs.grok.com/x-subscription";

/**
 * /troubleshooting — symptom-first fixes, ordered from least to most
 * destructive. Steps are from the official troubleshooting page and the
 * docs it links to; nothing here is a guess at an undocumented fix.
 */
export const TROUBLESHOOTING_DOC: ReferenceDoc = {
  href: "/troubleshooting",
  eyebrow: "Troubleshooting",
  title: "Grok Bot troubleshooting: fixes by symptom",
  seoTitle: "Grok Bot Troubleshooting: Sign-in, Limits, Apps, Routines",
  description:
    "Step-by-step fixes for Grok Bot sign-in loops, usage limits, apps that won’t connect, routines that don’t run, an unreachable computer, mobile, Slack and Teams.",
  ogTitle: "Grok Bot troubleshooting, by symptom",
  ogDescription:
    "Find your symptom, follow the steps in order, and only reset when the docs say to.",
  intro:
    "Find the symptom that matches what you see, then work through the steps in order. They follow the official troubleshooting docs, which start with the least destructive fix. One fact helps with almost everything below: a Bot’s cloud work keeps going even when the desktop or phone app is disconnected, and your chats are stored separately from the Bot’s computer.",
  checkedAt: "2026-12-08",
  sections: [
    {
      id: "start-here",
      title: "Start here",
      blocks: [
        {
          type: "p",
          text: "Most problems clear with a full restart. Do this before anything else, and check the status page before you change settings.",
        },
        { type: "h3", text: "Something is wrong and you don’t know what" },
        {
          type: "ul",
          items: [
            "Fully quit Grok Bot. On Mac, choose Quit from the menu bar; closing the window is not enough.",
            "Reopen it and try the same task again.",
            "Check that you are on the current app version (account menu → Support → About).",
            "If it still fails, find the matching symptom below.",
          ],
        },
        { type: "h3", text: "Is Grok Bot down?" },
        {
          type: "ul",
          items: [
            "Check status.cursor.com and look at the Grok Bot row. The app doesn’t show service status; you can subscribe to updates on the status page.",
            "If there is an incident, wait until it’s resolved, then send your message again.",
            "Don’t Reset the computer or reinstall the app during an incident. Neither fixes a service problem, and Reset can lose very recent changes.",
            "No incident, but the Bot says “Bot failed to respond” or “Model provider is overloaded”? Wait a moment and send the message again, then fully quit and reopen if it still doesn’t reply.",
            "If the computer is connected and the same prompt still fails, contact support with the error title, the request ID and a screenshot of the computer status.",
          ],
        },
        { type: "h3", text: "“Update required”" },
        {
          type: "ul",
          items: [
            "Grok Bot requires an update when your version is more than 14 days old and a newer one is out. Your Bots keep running in the cloud meanwhile.",
            "Choose Update, wait for the download, then choose Restart to update. If the download fails, choose Try again or Download the latest version.",
            "On Linux, the screen may give a command: sudo apt update && sudo apt install --only-upgrade grok-bot (Debian/Ubuntu) or sudo dnf upgrade --refresh grok-bot (Fedora/RPM).",
            "On a phone, choose Update Grok Bot to go to the App Store or Google Play.",
          ],
        },
        { type: "h3", text: "Grok Bot closed to update but is still on the old version" },
        {
          type: "ul",
          items: [
            "Check the version under Support → About in the account menu.",
            "Fully quit and reopen, then choose Check for Updates and Restart to Update again.",
            "If the version still hasn’t changed, download the latest version from grok.com/dashboard/grok-bot and install it over the current app. Your Bots and chats belong to your account, so they survive a reinstall.",
          ],
        },
        { type: "h3", text: "The app hangs on launch" },
        {
          type: "ul",
          items: [
            "Fully quit and relaunch (on Mac, Quit from the menu bar).",
            "If it hangs on every launch, contact support with your platform and Grok Bot version.",
          ],
        },
      ],
    },
    {
      id: "sign-in-and-accounts",
      title: "Sign-in and accounts",
      blocks: [
        {
          type: "p",
          text: "Grok Bot uses the shared SpaceXSI sign-in path; there is no separate Grok Bot login. Signing in only authenticates you. It does not link or combine your X, Grok or Cursor accounts, or switch your plan.",
        },
        { type: "h3", text: "Sign-in doesn’t complete" },
        {
          type: "ul",
          items: [
            "Keep Grok Bot open while authentication runs in your browser.",
            "Confirm the browser shows a successful sign-in, then return to the app yourself if it doesn’t regain focus.",
            "Choose Sign in on the welcome screen again, or Sign in with Grok Build from Settings if you’re already in the app.",
            "Confirm the account actually has Grok Bot access.",
            "If your organization uses SSO, complete the organization login rather than using a personal account.",
            "If your access comes from a seat on a self-serve Grok Business plan, choose Sign in with Grok and use the Grok account that holds the seat.",
          ],
        },
        { type: "h3", text: "Stuck in a sign-in loop or a persistent authentication error" },
        {
          type: "ul",
          items: [
            "Update the desktop app, then sign out and back in.",
            "Clear browser cache and cookies for cursor.com and x.ai, then sign in again in a private or incognito window.",
            "On desktop, try signing in at x.ai/bot with the same account. If the phone loops, sign in on desktop first.",
            "If the error started recently, wait 30 to 60 minutes and retry; some errors clear as your session refreshes.",
            "Reinstalling usually does not help. Some looped sign-ins and phone-verification blocks can only be fixed by support: send the exact error text, what you tried, and whether it started during SuperGrok or X Premium+ linking (plus a screenshot for a verification block).",
          ],
        },
        { type: "h3", text: "An error mentions Legacy Privacy Mode" },
        {
          type: "ul",
          items: [
            "Grok Bot needs cloud data storage, which Legacy Privacy Mode doesn’t permit.",
            "Change the account data setting, or ask your organization administrator to.",
          ],
        },
        { type: "h3", text: "You don’t see Link Grok Account, or the link went to the wrong account" },
        {
          type: "ul",
          items: [
            "Link Grok Account is on the Get Started with Grok Bot page and on the phone’s paywall screen. If you already have access, look under Settings → Usage & billing → Manage plan for Get access with Grok; it appears only when linking would raise your usage.",
            "A link is permanent and you can’t move it yourself. Contact support with both account emails.",
            "On The X Subscription there is nothing to link: Grok Bot draws from your plan’s shared weekly pool.",
          ],
        },
        { type: "h3", text: "Chats or Bots look missing" },
        {
          type: "ul",
          items: [
            "Fully quit and reopen Grok Bot.",
            "Open the same account on another device, including the phone. Bots and chats sync across devices on one account.",
            "Open Hidden Bots in the sidebar (Show Hidden Bots on the phone). Hidden Bots stay active and keep their history; choose Show in sidebar or Unhide.",
            "Confirm you are signed in to the same account, not a different login.",
            "Don’t use Recover or Reset to look for them. If they’re missing on every device, contact support with the Bot name and a screenshot of the sidebar.",
          ],
        },
      ],
    },
    {
      id: "usage-and-billing",
      title: "Usage and billing limits",
      blocks: [
        {
          type: "p",
          text: "On The X Subscription, Grok Bot is included on Premium, Super and Ultra and draws from a weekly pool shared with Grok and Grok Build. Past that pool, work continues only as Additional Usage paid from prepaid credit. Older plans keep their own billing unless you switch.",
        },
        { type: "h3", text: "The Bot stopped and says you hit your usage limit" },
        {
          type: "ul",
          items: [
            "Nothing is broken: your weekly usage is used up, and it resets each week.",
            "To keep going now on The X Subscription, add prepaid credit. On legacy plans, turn on on-demand usage, or move to a bigger plan.",
            "On the phone, if you have a usage limit reset, the warning above the message box offers Use reset. It isn’t offered before you hit the limit.",
            "Check usage under Usage at grok.com/dashboard.",
          ],
        },
        { type: "h3", text: "Credit is left, but Additional Usage stopped" },
        {
          type: "ul",
          items: [
            "Additional Usage stops when the prepaid balance is empty, when the monthly additional usage limit (spending cap) is reached, or, on a team, when your own monthly limit is reached.",
            "Adding credit does not raise the monthly cap. Raise or clear the cap under Additional usage credits on grok.com/dashboard.",
          ],
        },
        { type: "h3", text: "You want charges to stop when the weekly pool runs out" },
        {
          type: "ul",
          items: [
            "The X Subscription: leave Auto Top-up off, or set a monthly additional usage limit under Additional usage credits at grok.com/dashboard/billing.",
            "Legacy plans: turn off on-demand, or set Settings → Usage & billing → On-demand monthly limit (or Monthly Limit under Spending on the dashboard).",
            "Spend alerts don’t stop usage; only a limit does. On legacy on-demand, a running Bot can finish a little past the cap.",
          ],
        },
        { type: "h3", text: "Usage runs out faster than expected" },
        {
          type: "ul",
          items: [
            "Each routine run spends usage. An hourly schedule, a short interval or a Slack trigger on a busy channel can use a week of usage in a day.",
            "Pause routines you don’t need, then ask the Bot to widen schedules and narrow Slack triggers before raising a plan or limit.",
            "Test runs spend usage too, because they do the real work.",
          ],
        },
        { type: "h3", text: "Your SuperGrok limit doesn’t match your Grok Bot usage" },
        {
          type: "ul",
          items: [
            "They are separate meters for separate products. On a legacy account, see Grok Bot usage under Settings → Usage & billing, not in the Grok app.",
            "A legacy plan and a SuperGrok link don’t add together; Grok Bot uses whichever grants more weekly usage.",
            "After upgrading SuperGrok, allow up to 24 hours for the weekly limit to move. You don’t need to link again.",
          ],
        },
      ],
    },
    {
      id: "apps-and-plugins",
      title: "Connectors, plugins and reconnecting",
      blocks: [
        {
          type: "p",
          text: "Added means an app is installed, not that you are signed in. Check its status in Connect apps before anything else.",
        },
        { type: "h3", text: "A plugin won’t install or authenticate" },
        {
          type: "ul",
          items: [
            "Open Connect apps from the sidebar, select the connected count next to the title, and confirm the plugin is installed.",
            "Open the app and choose Authenticate (Authorize on the phone). Finish the sign-in with the intended account in your browser.",
            "Return to Grok Bot and retry the task. Don’t wait for a connect card; the Bot shows one only when an app needs you to sign in.",
            "If the card says it’s waiting, choose Reopen. If it asks “Still signing in to” the app, finish in the browser or choose Try again. If it failed, choose Retry. If the button changes to Reconnect, choose it.",
            "If Grok Bot says to Finish setting up the app, add the server URL or other value its setup asks for, then connect again.",
          ],
        },
        { type: "h3", text: "What the status in Connect apps means" },
        {
          type: "ul",
          items: [
            "Needs auth or Disconnected: choose Authenticate and finish the sign-in.",
            "Disabled by team admin: your team’s connector policy blocks it. Ask the admin to enable it.",
            "Connected: send the Bot a new message and ask it to try the app again.",
          ],
        },
        { type: "h3", text: "It still won’t stay connected" },
        {
          type: "ul",
          items: [
            "Choose Remove, add the app again, and sign in. Do this too if authorization was revoked in the source service.",
            "Check whether the connector needs an organization-provided value or admin configuration.",
            "If the provider keeps rejecting the app’s Client Secret, update it in the app’s connector settings, then reconnect. Signing in again without fixing it won’t hold.",
            "If Google keeps ending access to Gmail or another Google app, check your Google security checkup; the docs list password changes, security alerts, Advanced Protection, Workspace admin rules and VPNs or shared accounts as common causes.",
            "If re-authorizing completes but the app still shows disconnected, contact support with the app name.",
          ],
        },
        { type: "h3", text: "The X plugin is connected, but private X requests fail" },
        {
          type: "ul",
          items: [
            "Public X search is built in and needs no plugin. The X plugin is only for private data such as DMs, bookmarks and your home timeline, and it uses your own X developer account’s API credits.",
            "Sign in at console.x.com with the same X account and check the credit balance. If it shows $0.00, add prepaid credits there.",
            "Retry in Grok Bot. Reconnecting the plugin or changing your Grok Bot plan does not add X API credits.",
          ],
        },
        { type: "h3", text: "A website keeps asking you to log in" },
        {
          type: "ul",
          items: [
            "Take over the computer and sign in yourself, including two-factor or CAPTCHA steps.",
            "Wait for the signed-in page to load, then tell the Bot to continue from the current page.",
            "Fingerprint, Face ID, Windows Hello and passkeys saved on your own laptop or phone don’t work on the Bot’s computer. For Okta or SSO apps, choose Take over on the Computer card marked Action needed and use a method your company allows there.",
            "On Mac and Windows, you can turn on Use hardware security keys under Settings → General → Security key.",
            "Never paste a password or verification code into ordinary chat.",
          ],
        },
      ],
    },
    {
      id: "routines",
      title: "Routines not running or failing",
      blocks: [
        { type: "h3", text: "A routine didn’t run" },
        {
          type: "ul",
          items: [
            "Open the routine and confirm it isn’t Paused (on the phone, Active is on).",
            "Check When to run shows the schedule and time zone you expect. A new schedule waits for its next time.",
            "Confirm the owning Bot still exists and the plugins it needs are still authenticated.",
            "Confirm the computer can reach the source system, and that usage or account access hasn’t been paused.",
            "For an event trigger, confirm the source channel, repository and matching rule are still valid, and that the event was new and matched the filter. Ask the Bot which events its filter lets through.",
            "Read the recent run history for a failure reason.",
            "If it isn’t paused but hasn’t run for 24 hours or more with no error shown, report a bug with the Bot name and routine details.",
          ],
        },
        { type: "h3", text: "You want to test a routine safely" },
        {
          type: "ul",
          items: [
            "If the routine shows Test on desktop, use it only with safe input. A test run performs real work and can take real external actions.",
            "If there is no Test button, ask the Bot to do the same work once in chat with a safe input, then check the first scheduled run.",
          ],
        },
        { type: "h3", text: "A run failed with “Automation run rate limit exceeded”" },
        {
          type: "ul",
          items: [
            "Routines are limited to 300 runs per hour across all your routines and 200 per hour for one routine. A run past either limit fails and isn’t retried.",
            "Rerun it yourself or resend the webhook call, and ask the Bot to narrow the trigger if it keeps happening.",
          ],
        },
        { type: "h3", text: "A run fails with an error" },
        {
          type: "ul",
          items: [
            "Copy the request ID from the message, then try the task again.",
            "If the same prompt fails on a fresh run, report a bug with the error text and request ID.",
          ],
        },
        { type: "h3", text: "An approval expired" },
        {
          type: "ul",
          items: [
            "Approvals from work that started without you (a routine, a trigger, a message from another Bot) expire after about 30 minutes, and the action doesn’t run.",
            "Turn on Notifications for Bots that run routines so you see cards in time.",
            "Choose Always allow for actions you trust, and ask the Bot to try again after an approval expires.",
            "If an action keeps asking, check Custom rules under Settings → General → Bot for a matching Ask first rule, including team rules your admin requires.",
          ],
        },
        { type: "h3", text: "Routines were paused while you were away" },
        {
          type: "ul",
          items: [
            "To control unattended usage, Grok Bot may ask whether to keep routines running after a long absence and pause them if nobody answers.",
            "Review paused routines when you return and resume the ones you still need.",
          ],
        },
      ],
    },
    {
      id: "the-computer",
      title: "The Bot’s computer",
      blocks: [
        { type: "h3", text: "The computer is still setting up or updating" },
        {
          type: "ul",
          items: [
            "First setup and updates can take several minutes. Keep the app open while it shows progress such as “Setting up your Grok Bot…” or “Updating Grok Bot’s computer” (“Starting your computer…” on the phone).",
            "On “Update still running” or “Taking longer than usual”, Keep waiting is the safe choice.",
            "Choose Recover only if the update looks stuck and the app offers Recover computer.",
            "If Update says the files aren’t backed up yet, wait and try again. Don’t Reset to force it.",
            "If Settings says “An agent couldn’t pause in time, so the computer was not updated”, let that Bot finish, then choose Update again.",
          ],
        },
        { type: "h3", text: "The computer can’t be reached" },
        {
          type: "ul",
          items: [
            "If it says Reconnecting or “Couldn’t reach Grok Bot’s computer”, wait, then choose Retry. Don’t Reset during this. A Bot can’t finish a turn until the connection returns.",
            "If the computer card says Unreachable while chat still works, a VPN or company firewall may be blocking it. Try another network or ask your network admin.",
            "Fully quit and reopen Grok Bot.",
            "If an update is offered, choose Update Bot’s computer in Settings → Computer.",
            "Then, if it still can’t reconnect, choose Recover computer. Use Reset only after all of these. See “Resets” below for what each one keeps.",
          ],
        },
        { type: "h3", text: "“You’re offline”" },
        {
          type: "ul",
          items: [
            "Your device has no internet connection. Your Bots keep working in the cloud.",
            "The open chat may show “Showing saved messages” until the connection returns; the app refreshes on its own.",
          ],
        },
        { type: "h3", text: "Files are missing from the computer" },
        {
          type: "ul",
          items: [
            "Deleting files on the computer, even with rm -rf, doesn’t delete chats.",
            "Synced computer data has a durable copy, and reopening the computer restores from it, so synced files usually come back.",
            "If it’s still empty after Recover, stop making changes inside it and contact support.",
            "Files that exist only on your own Mac or Windows machine aren’t covered. Keep your own backups.",
          ],
        },
        { type: "h3", text: "The computer is low on disk space" },
        {
          type: "ul",
          items: [
            "This is the Bot’s cloud computer, not your laptop. The Bot tells you once, lists the biggest files and offers to delete them.",
            "Nothing is deleted unless you say yes. Low disk space is not data loss.",
          ],
        },
        { type: "h3", text: "A Bot appears stuck" },
        {
          type: "ul",
          items: [
            "Check the status in the sidebar and the conversation.",
            "Open the computer to see whether the Bot is waiting on a page.",
            "Look for a question, approval, login, CAPTCHA or secret request.",
            "Send a short redirect if the approach is wrong, or “Stop now” if the work should end.",
            "One Bot runs one computer-use task on its screen at a time, so an active one may need to finish first.",
          ],
        },
        { type: "h3", text: "A website times out or won’t connect" },
        {
          type: "ul",
          items: [
            "Some sites drop connections from the computer’s shared network even when they open on your device. Update, Recover and Reset don’t change this, so skip them.",
            "Turn on Route traffic through this computer under Settings → Computer → Your computer, so the site sees your network. It works while the desktop app is open.",
            "Or set Execution on this computer to Ask every time or Always allow so the Bot runs the commands on your desktop instead.",
            "If neither fits, contact support with the site address and a screenshot.",
          ],
        },
        { type: "h3", text: "Local computer work is refused" },
        {
          type: "ul",
          items: [
            "Check Execution on this computer under Settings → Computer → Your computer.",
            "If the Bot says “Local tools are turned off” while your setting is Always allow or Ask every time, the docs call this a known issue on the service’s side. Your setting is correct, and restarting, reinstalling or changing the setting won’t clear it.",
          ],
        },
        { type: "h3", text: "An attachment can’t be read" },
        {
          type: "ul",
          items: [
            "Size limits: 25 MB for an image, 250 MB for a document, audio or other file, 1 GB for a video, and 200 MB of images per message.",
            "No more than 20 files per message on desktop.",
            "The file must not be encrypted or password-protected, the upload must finish before you send, and the type must be supported.",
            "Try exporting an unusual format as PDF, CSV, plain text or an image.",
          ],
        },
      ],
    },
    {
      id: "mobile",
      title: "Mobile",
      blocks: [
        { type: "h3", text: "The phone shows a different account or no access" },
        {
          type: "ul",
          items: [
            "Sign in with the same account you use on desktop or web. Access carries over from the same account.",
            "If the account asks for an authenticator code, enter it on “Enter your verification code”, or choose Use the browser instead.",
            "If your access comes from a SuperGrok or X Premium+ link, choose Link Grok Account, finish in the browser, then choose Finished Linking? Refresh My Status.",
            "Don’t buy a second subscription through Apple or Google Play if your account already includes Grok Bot.",
          ],
        },
        { type: "h3", text: "You can’t change or cancel a phone subscription" },
        {
          type: "ul",
          items: [
            "The store you bought through handles it. Cancel on iOS in Apple ID → Subscriptions, and on Android in Google Play → Payments & subscriptions → Subscriptions.",
            "On Android, a subscription belongs to the Grok Bot account that bought it. Changing the plan from a different account fails with a general error and nothing is charged; sign in to the owning account instead.",
          ],
        },
        { type: "h3", text: "A Bot can’t use your phone’s apps" },
        {
          type: "ul",
          items: [
            "Keep Grok Bot open on the phone while the Bot works.",
            "Ask from your own chat with a Bot you own. It doesn’t work in group chats, in Slack, or with someone else’s Team Bot.",
            "Open Settings → Connect apps and choose iPhone or Android next to All. If an app shows Denied, choose Open Settings and turn it on.",
            "If your team limits local execution, the device page shows what your admin allows under Tools on this device.",
          ],
        },
        { type: "h3", text: "Too many notifications, or none" },
        {
          type: "ul",
          items: [
            "To silence one Bot, tap its name at the top of the chat and turn off Notifications.",
            "To stop all phone alerts, turn off Notifications in the phone’s Settings.",
            "While you use the desktop app on macOS or Windows, notifications from Bots you own go to the desktop instead.",
          ],
        },
        { type: "h3", text: "A login typed in Vault won’t save on iPhone" },
        {
          type: "ul",
          items: [
            "On Grok Bot for iPhone 1.18.0 with iOS 26 or later, New item → Login shows only a back button. Update to 1.19.0 or later from the App Store.",
          ],
        },
        { type: "h3", text: "You need to fix the computer from the phone" },
        {
          type: "ul",
          items: [
            "On iPhone and Android, Settings → Bot → Bot Computer has Reset Computer.",
            "Updating and recovering the computer need the desktop app, so try those there first.",
          ],
        },
      ],
    },
    {
      id: "team-bots-slack-teams",
      title: "Team Bots, Slack and Microsoft Teams",
      blocks: [
        { type: "h3", text: "A Team Bot is missing or blocked" },
        {
          type: "table",
          headers: ["What you see", "What to do"],
          rows: [
            ["Browse Team Bots isn’t under +", "Team Bots need a Team or Enterprise plan. Ask an admin to add you to your team, or update the app."],
            ["Bot Not Found or No Access to This Bot", "Ask the Bot’s owner or a Manager to share it with you."],
            ["Only team admins can share Bots", "Ask a team admin to share it for you."],
            ["This Bot’s owner has reached their usage limit", "The reply was billed to the owner. Ask them to check their plan."],
            ["Your admin has turned off sharing logins with Bots", "Ask a team admin to turn on Allow Shared Logins."],
          ],
        },
        { type: "h3", text: "In Slack, the Bot asks you to link an account" },
        {
          type: "ul",
          items: [
            "Link Slack under Settings → General → Team Bots, using your account on the Bot’s team.",
            "If it still asks after you linked, unlink there, then choose Connect again with your account on the Bot’s team.",
            "Slack guests, Slack Connect channels and other workspaces can’t use a Team Bot.",
          ],
        },
        { type: "h3", text: "Connecting a Team Bot to Slack says Awaiting admin approval" },
        {
          type: "ul",
          items: [
            "Share the Bot before you connect it.",
            "Ask a Slack workspace admin to approve the app.",
          ],
        },
        { type: "h3", text: "The Bot isn’t showing up in Microsoft Teams" },
        {
          type: "table",
          headers: ["What you see", "What to do"],
          rows: [
            ["Microsoft Teams isn’t enabled", "A team admin chooses Enable Microsoft Teams on the Grok Bot page of the team dashboard."],
            ["Publish this Bot to your team first…", "The Bot is a draft. Choose Publish, then connect."],
            ["Waiting on admin approval", "A Teams admin approves it under Teams apps → Manage apps → Pending approval. Microsoft doesn’t notify them, so send the link, then choose Check again."],
            ["Your Teams admin declined", "Read their note, make changes, and choose Resubmit."],
            ["Microsoft Teams didn’t accept the app", "Your organization doesn’t allow custom apps. Choose Download app package and send it to your Teams admin."],
            ["Blocked by your organization’s Teams app policy", "A Teams admin allows the app in the Teams admin center."],
            ["Need admin approval", "Send a Teams or Global admin the consent link, then connect again."],
            ["Microsoft Teams stopped working for your team", "The connection expired. A team admin chooses Reconnect Microsoft Teams on the dashboard."],
            ["Finishing setup in Microsoft Teams", "Approved and still setting up. It can take up to an hour and finishes on its own."],
            ["A Link Account card", "Your Microsoft account isn’t linked yet. Choose it and sign in."],
          ],
        },
      ],
    },
    {
      id: "resets",
      title: "Resets: Update, Recover and Reset",
      blocks: [
        {
          type: "p",
          text: "The app and the computer update separately. Updating the desktop app does not reset the cloud computer. Computer controls are in Settings → Computer, under Bot’s computer.",
        },
        {
          type: "table",
          headers: ["Action", "Keeps", "Removes"],
          rows: [
            ["Update (software update)", "Everything, including installed apps", "Nothing"],
            ["Update (full computer update)", "Bots, files and logins", "Installed apps and packages"],
            ["Recover", "Bots, files and logins that were saved", "Installed apps and packages, running work, and very recent changes if the computer couldn’t be reached"],
            ["Reset", "Bots, files and logins from the last save", "Installed apps and packages, running work, and very recent changes if the computer couldn’t be reached"],
          ],
        },
        { type: "h3", text: "Before you Recover or Reset" },
        {
          type: "ul",
          items: [
            "Work through Retry, a full restart and Update Bot’s computer first.",
            "If Bots recently disappeared or saving failed, contact support before using either one.",
            "Don’t start a second Update or Reset while one is running. Repeated resets can interrupt a restore that is still finishing.",
            "If Recover or Reset fails, use Retry Recovery or Retry Reset once, then stop and contact support.",
          ],
        },
        { type: "h3", text: "After a Recover, Reset or full update" },
        {
          type: "ul",
          items: [
            "Reinstall project folders such as node_modules or a Python virtual environment; they aren’t saved.",
            "Expect to sign in to some company tools again; sign-in sessions can drop when a computer is recreated.",
            "A secret typed into a file or shell profile may be gone. Secrets saved in Vault, the secure secret card or Team Bot Secrets are separate and stay.",
          ],
        },
      ],
    },
    {
      id: "contact-support",
      title: "When to contact support or report a bug",
      blocks: [
        {
          type: "p",
          text: "The docs point you to support when a step above says so: sign-in loops and verification blocks, Bots missing on every device, a computer still empty after Recover, a failed Recover or Reset after one retry, or an app that stays disconnected after re-authorizing. A routine that silently hasn’t run for 24 hours, or a prompt that fails again on a fresh run, goes to the report-a-bug page instead.",
        },
        { type: "h3", text: "How to reach them" },
        {
          type: "ul",
          items: [
            "Desktop: account menu → Support → Send Feedback (on a Mac, also Help → Send Feedback). Keep Include current conversation ID selected if the problem is in the open chat.",
            "Phone: Settings → Send Feedback. For a problem with one Bot, choose it and keep Include Bot ID on.",
            "Email support@x.ai from the email on your Grok Bot account. Billing and cancellation questions go to the same address.",
          ],
        },
        { type: "h3", text: "What to include" },
        {
          type: "ul",
          items: [
            "The email on your Grok Bot account.",
            "Version and platform: account menu → Support → About → Copy version info.",
            "What you were doing, and the Bot or routine name.",
            "The exact error message or a screenshot.",
            "The approximate time and time zone.",
            "The request ID (right-click the message → Copy request ID) or conversation ID, if shown.",
            "The steps you already tried.",
            "Never include passwords, one-time codes, private keys or secret values.",
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Troubleshooting", href: `${DOCS}/troubleshooting` },
    { label: "Frequently asked questions", href: `${DOCS}/faq` },
    { label: "Grok Bot for mobile", href: `${DOCS}/mobile` },
    { label: "Use Grok Bot in Microsoft Teams", href: `${DOCS}/microsoft-teams` },
    { label: "Use the computer and apps", href: `${DOCS}/computer-and-apps` },
    { label: "Skills and routines", href: `${DOCS}/skills-routines-and-automations` },
    { label: "Routine triggers", href: `${DOCS}/routine-triggers` },
    { label: "Create and share a Team Bot", href: `${DOCS}/create-a-team-bot` },
    { label: "Vault and secure sign-in", href: `${DOCS}/vault` },
    { label: "Grok Bot sign-in", href: `${XSUB}/grok-bot-sign-in` },
    { label: "Usage limits (The X Subscription)", href: `${XSUB}/usage-limits` },
    { label: "Extra usage credits and top-ups", href: `${XSUB}/extra-usage` },
    { label: "Spending caps", href: `${XSUB}/spending-caps` },
  ],
  related: [
    { label: "Security & privacy", href: "/security" },
    { label: "Trust & cost", href: "/trust-and-cost" },
    { label: "Routines", href: "/routines" },
    { label: "Team Bots", href: "/team-bots" },
  ],
};
