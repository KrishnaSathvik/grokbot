/** The four ideas the overview page leads with. Each is a short cut of one "five things" entry. */
export interface Concept {
  title: string;
  body: string;
  href: string;
}

export const KEY_CONCEPTS: Concept[] = [
  {
    title: "It keeps working",
    body: "The work happens on a persistent computer in the cloud, not on your laptop. Closing your laptop doesn't stop a task or routine that's already running.",
    href: "/how-it-works#five-things",
  },
  {
    title: "You show it once",
    body: "Walk it through a job once and it can save the steps as a skill to rerun later. Check the first few runs before you stop reading them.",
    href: "/how-it-works#five-things",
  },
  {
    title: "It comes back for decisions",
    body: "It returns when the job is finished, or when it needs you to decide something. The real calls stay with you.",
    href: "/how-it-works#basics",
  },
  {
    title: "It runs on a schedule",
    body: "Every weekday at seven, when a certain kind of email lands, or when a Slack message or a watched app changes. You can look back at what it did on any day.",
    href: "/how-it-works#five-things",
  },
];

export const START_HERE = [
  { label: "Understand it", why: "Learn what a helper actually is", href: "/how-it-works" },
  { label: "Choose one useful job", why: "Browse 56 practical examples", href: "/jobs" },
  { label: "Try it for one week", why: "Follow the four-stage guide", href: "/getting-started#first-week" },
];
