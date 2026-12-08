import type { MarketplaceBot } from "./generated-types";
import type { Oversight } from "./types";

/**
 * This guide's suggested oversight for a Marketplace Bot, derived from what
 * the listing says it connects to and runs. It is editorial advice, shown
 * with that label, never presented as a product setting.
 */
const MONEY_OR_PUBLIC = [
  "quickbooks", "ramp", "shopify", "stripe", "gusto", "x", "hubspot", "salesforce", "attio",
  "gmail", "outlook", "agentmail", "whatsapp", "google ads", "meta", "tiktok", "linkedin", "github", "vercel",
];

export function suggestedOversight(bot: MarketplaceBot): { level: Oversight; reason: string } {
  const apps = bot.apps.filter((a) => !a.optional).map((a) => a.name.toLowerCase());
  const sensitive = apps.filter((a) => MONEY_OR_PUBLIC.some((k) => a === k || a.startsWith(`${k} `)));
  if (sensitive.length > 0) {
    return {
      level: "approval",
      reason: `It connects to ${listNames(bot.apps.filter((a) => sensitive.includes(a.name.toLowerCase())).map((a) => a.name))}, where an action can send, publish, spend or change something other people see. Keep those actions behind your yes.`,
    };
  }
  if (bot.routines.length > 0 || apps.length > 0) {
    return {
      level: "review",
      reason: bot.routines.length
        ? "It can run jobs on its own. Read the first few runs before you let a routine continue unattended."
        : "It works inside your connected apps. Read its output for the first week.",
    };
  }
  return { level: "low", reason: "Its listing names no connected apps or routines, so it mostly researches, drafts or answers in chat." };
}

export const OVERSIGHT_TEXT: Record<Oversight, string> = {
  low: "Hand it over",
  review: "Review its work",
  approval: "Approve actions first",
};

export function listNames(names: string[]): string {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
