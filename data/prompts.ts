import type { AvatarAppearance } from "@/lib/avatar";

export interface Prompt {
  who: string;
  /** Slug of the job on the Jobs page this message is an example for. */
  job: string;
  text: string;
  /** Closest Bot Marketplace listing, or a Marketplace category page when no listed Bot fits. */
  href: string;
  avatar: AvatarAppearance;
}

export const PROMPTS: Prompt[] = [
  {
    who: "Inbox helper",
    job: "inbox-helper",
    text: "Go through my inbox every morning, sort out what's urgent, and write replies for me to check.",
    href: "https://grok.com/marketplace/bots/email-inbox-manager",
    avatar: { shape: "cloud", color: "blue", expression: "attentive" },
  },
  {
    who: "Your assistant",
    job: "your-assistant",
    text: "Read my messages, email and calendar overnight and tell me the three things that matter today.",
    href: "https://grok.com/marketplace/bots/the-morning-newspaper",
    avatar: { shape: "circle", color: "blue", expression: "neutral" },
  },
  {
    who: "Meeting prep",
    job: "meeting-prep",
    text: "Before each meeting, put together who's coming, what we said last time, and what's still open.",
    href: "https://grok.com/marketplace/bots/account-research",
    avatar: { shape: "squircle", color: "blue", expression: "happy" },
  },
  {
    who: "Finding candidates",
    job: "finding-candidates",
    text: "Look for people who'd suit this role, write a first message in my voice, and leave me a shortlist.",
    href: "https://grok.com/marketplace/bots/sherlock",
    avatar: { shape: "triangle", color: "blue", expression: "attentive" },
  },
  {
    who: "Expenses",
    job: "expenses",
    text: "Every Friday, pull the week's expenses together and chase anyone who hasn't sent a receipt.",
    href: "https://grok.com/marketplace/operations",
    avatar: { shape: "hexagon", color: "blue", expression: "happy" },
  },
  {
    who: "Ticket sorting",
    job: "ticket-sorting",
    text: "Check the support queue twice a day, draft the replies, and only message me if something looks serious.",
    href: "https://grok.com/marketplace/bots/customer-question-drafter",
    avatar: { shape: "capsule", color: "blue", expression: "attentive" },
  },
  {
    who: "Travel",
    job: "travel",
    text: "Find flights and a hotel for Chicago next month within my usual budget, check with me, then book it.",
    href: "https://grok.com/marketplace/personal",
    avatar: { shape: "droplet", color: "blue", expression: "excited" },
  },
  {
    who: "Subscriptions",
    job: "subscriptions",
    text: "Go through my receipts and find every subscription I'm paying for. Suggest what to cancel.",
    href: "https://grok.com/marketplace/bots/haggle-bot",
    avatar: { shape: "circle", color: "blue", expression: "suspicious" },
  },
];

export const PROMPT_CTAS = [
  { label: "Get Grok Bot", href: "https://grok.com/product/bot", solid: true },
  { label: "Browse the Bot Marketplace", href: "https://grok.com/marketplace", solid: false },
  { label: "Read the official guides", href: "https://grok.com/guides/bot", solid: false },
];

export function promptForJob(slug: string): Prompt | undefined {
  return PROMPTS.find((p) => p.job === slug);
}
