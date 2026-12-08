import type { ReferenceDoc } from "@/lib/content/types";
import { COMPARE_DOC } from "./compare";
import { DEVELOPERS_DOC } from "./developers";
import { PAGES_DOC } from "./pages";
import { SECURITY_DOC } from "./security";
import { TEAM_BOTS_DOC } from "./team-bots";
import { TEMPLATES_DOC } from "./templates";
import { TROUBLESHOOTING_DOC } from "./troubleshooting";

/** Long-form, docs-grounded reference pages. Each one is served at its own `href`. */
export const REFERENCE_DOCS: ReferenceDoc[] = [
  TEAM_BOTS_DOC,
  PAGES_DOC,
  TEMPLATES_DOC,
  SECURITY_DOC,
  TROUBLESHOOTING_DOC,
  DEVELOPERS_DOC,
  COMPARE_DOC,
];

export function referenceDoc(href: string): ReferenceDoc {
  const doc = REFERENCE_DOCS.find((d) => d.href === href);
  if (!doc) throw new Error(`Unknown reference doc: ${href}`);
  return doc;
}
