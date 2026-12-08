import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { SectionHead } from "@/components/layout/SectionHead";

const ITEMS = [
  {
    title: "It works on a cloud computer",
    body: (
      <>
        A persistent computer in the cloud, not your laptop. It sleeps when idle, but its files and sign-ins stay, so it
        picks up where it left off instead of starting cold. All your own helpers share that computer, each with its
        own screen, so a login one helper makes is there for the others. Passwords and cards saved in Vault fill into
        the page without the helper seeing them.
      </>
    ),
  },
  {
    title: "You show it once",
    body: (
      <>
        Walk it through a job one time while it records the screen, and it can save the steps as a skill to rerun.
        Read the first few runs: it can still improvise where your demonstration didn&rsquo;t cover a case.
      </>
    ),
  },
  {
    title: "It runs on a schedule, or on a signal",
    body: (
      <>
        Every weekday at seven, when a Slack message or a certain kind of email lands, or when a watched app or page
        changes. These are <Link href="/routines">routines</Link>, and you can look back at what each run did. A run
        still needs usage available, from your weekly pool or prepaid credit, and anything behind an approval waits for you.
      </>
    ),
  },
  {
    title: "It remembers, and speaks up",
    body: (
      <>
        Each helper keeps your preferences, the rules you give it and a dated log of its work, so you explain a job
        once. Your main helper also checks in on its own: it offers work it spots and suggests routines, but asks
        before risky actions and doesn&rsquo;t set up a routine without your say-so.
      </>
    ),
  },
  {
    title: "They work together",
    body: (
      <>
        Put a few helpers in one chat and they hand jobs between themselves, with your main helper coordinating. On a
        Team or Enterprise plan, a <Link href="/team-bots">Team Bot</Link> can be shared with colleagues and used in
        Slack or Microsoft Teams, and helpers can join Google Meet, Zoom and Teams calls on plans that include
        meetings. They can also build <Link href="/pages">Pages</Link> (shareable reports and trackers, still rolling out) and{" "}
        <a href="https://grok.com/news/grok-bot-and-x" target="_blank" rel="noopener">
          connect X
        </a>
        , so a helper can search posts, read your timeline and check mentions. Paid users get some free X API credits
        to start. <Link href="/features">See all features</Link>.
      </>
    ),
  },
];

export function FiveThings() {
  return (
    <Section id="five-things">
      <SectionHead id="five-things" label="Five things to know" title="How it works, in five">
        <ol className="mt-10 max-w-[1040px] list-none border-t border-ink p-0">
          {ITEMS.map((item, i) => (
            <li
              key={item.title}
              className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-4 gap-y-2 border-b border-rule py-10 md:grid-cols-[4.5rem_minmax(12rem,30%)_minmax(0,1fr)] md:gap-x-8"
            >
              <span className="font-display text-[32px] font-light leading-none tracking-tight text-subtle">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[24px] leading-tight">{item.title}</h3>
              <p className="col-start-2 max-w-[58ch] text-[17.5px] leading-[1.7] text-muted md:col-start-3 md:pt-1">{item.body}</p>
            </li>
          ))}
        </ol>
      </SectionHead>
    </Section>
  );
}
