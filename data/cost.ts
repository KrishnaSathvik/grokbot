export interface Plan {
  name: string;
  /** The number, shown large. */
  amount: string;
  /** What the number is per, shown small. */
  per: string;
  /** "From", or empty. */
  qualifier: string;
  body: string;
  primary: boolean;
}

export const COST = {
  /** The takeaway, before any plan: what you actually pay for. */
  takeaway: ["An X Subscription plan of Premium or higher", "Extra usage, only if you top up and the job needs it"],
  intro:
    "You can't buy Grok Bot on its own. Since October 12, 2026 it comes with The X Subscription — one plan covering Grok, Grok Bot, Grok Build (formerly Cursor) and X Premium. Free and Plus don't include Grok Bot; Premium and above do. Helper usage draws from a weekly pool shared with Grok chat and Grok Build, so a busy week of chat or coding leaves less for helpers. Past the pool, work continues only on prepaid extra usage.",
  plans: [
    {
      name: "Premium",
      amount: "$30",
      per: "a month",
      qualifier: "",
      body: "The cheapest plan that includes Grok Bot. 4× the usage of Plus, shared across Grok, Grok Bot and Grok Build, plus X Premium+ benefits.",
      primary: true,
    },
    {
      name: "Super",
      amount: "$100",
      per: "a month",
      qualifier: "",
      body: "Everything in Premium with 15× the usage of Plus, early access to new features and faster responses at peak times.",
      primary: false,
    },
    {
      name: "Ultra",
      amount: "$200",
      per: "a month",
      qualifier: "",
      body: "Everything in Super with 50× the usage of Plus, the highest limits, the earliest access to new features and priority at peak times.",
      primary: false,
    },
    {
      name: "Teams & companies",
      amount: "Per seat",
      per: "",
      qualifier: "",
      body: "Teams pay the individual price per seat, each with its own weekly pool, and get Team Bots. Enterprise is on request, with admin controls and SSO.",
      primary: false,
    },
  ] satisfies Plan[],
  drivers: [
    {
      title: "A plan that includes it",
      body: "There is no standalone Grok Bot price. Premium, Super or Ultra on The X Subscription include it; Free and Plus do not.",
    },
    {
      title: "One shared weekly pool",
      body: "Helpers, Grok chat and Grok Build all draw from the same weekly allowance. Different work draws at different rates.",
    },
    {
      title: "Extra usage is prepaid",
      body: "Past the weekly pool, work continues only from prepaid top-up credit. Auto top-up is off unless you turn it on.",
    },
    {
      title: "Third-party models cost extra",
      body: "Non-Grok models in Grok Build are never in the pool. They're billed from your prepaid credit at API list prices from the first use.",
    },
  ],
  /** People still on older plans: they don't have to switch. */
  legacy:
    "Already on SuperGrok, Cursor (now Grok Build) or X Premium+? Nothing changes unless you switch. On those older plans Grok Bot comes with Grok Build Pro, Pro+, Ultra or Teams, or by linking an individual SuperGrok, SuperGrok Plus, SuperGrok Heavy or X Premium+ account — not SuperGrok Lite. Linked grants and Grok Build plans don't stack, and on those plans an on-demand monthly limit is not a hard stop mid-run: a helper already working can finish past it. Switching to The X Subscription is optional, and permanent once done.",
  note: "Runs on Mac, Windows and Linux, and on iPhone and Android. Prices are US monthly, before tax, and have changed several times since launch — check the official pricing page before you commit.",
  /** Ways to keep the bill predictable. Each one restates something already on this page or in the first-week plan. */
  controls: [
    { title: "One job first", body: "Give a helper one job you already know well. Add the second only when the first runs quietly." },
    { title: "Drafts before actions", body: "Let it write and gather at first. Nothing sends, pays or deletes until you've read a week of its work." },
    { title: "Only the accounts it needs", body: "Log it into what that one job needs, not everything at once. Less to watch, less to undo." },
    { title: "Set a monthly cap on extra usage", body: "Leave auto top-up off and set a monthly additional-usage limit until you've seen what a normal week costs. Spend alerts warn you; only the limit stops extra usage." },
    { title: "Check the price at the source", body: "Plans and prices have changed several times since launch. Confirm on the official pricing page before you commit." },
  ],
};
