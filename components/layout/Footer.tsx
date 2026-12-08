import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-rule py-8">
      <Container>
        <p className="max-w-[52ch] font-display text-[13.5px] text-muted">
          An independent, practical guide to Grok Bot, SpaceXSI&rsquo;s always-on helpers. Not affiliated with SpaceXSI.
        </p>
      </Container>
    </footer>
  );
}
