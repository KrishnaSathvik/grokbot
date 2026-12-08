/**
 * Minimal HTML helpers for the sync scripts. The official pages are Next.js
 * apps, so most data comes from their embedded React Server Component payload
 * (`self.__next_f.push([1, "..."])`), which is plain JSON once unescaped.
 * Imported text is treated as untrusted data: it is stored and rendered as
 * text, never executed or interpreted as HTML.
 */

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  rsquo: "’",
  lsquo: "‘",
  rdquo: "”",
  ldquo: "“",
  mdash: "—",
  ndash: "–",
  hellip: "…",
};

export function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, code: string) => {
    if (code[0] === "#") {
      const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return ENTITIES[code.toLowerCase()] ?? m;
  });
}

/** Strip tags and HTML comments, decode entities, collapse whitespace. */
export function textOf(html: string): string {
  return decodeEntities(html.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

/** Concatenate a Next.js page's RSC payload into one unescaped string. */
export function rscPayload(html: string): string {
  const parts: string[] = [];
  const re = /self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g;
  for (const m of html.matchAll(re)) {
    try {
      parts.push(JSON.parse(m[1]) as string);
    } catch {
      // Skip a malformed chunk rather than fail the whole page.
    }
  }
  return parts.join("");
}

/**
 * Find every JSON object in `text` that starts with `startsWith` and passes
 * `keep`. Uses a bracket scanner that respects strings, so it handles nesting.
 */
export function findJsonObjects<T>(text: string, startsWith: string, keep: (o: unknown) => o is T): T[] {
  const out: T[] = [];
  let from = 0;
  for (;;) {
    const start = text.indexOf(startsWith, from);
    if (start < 0) break;
    const end = matchingBrace(text, start);
    from = start + 1;
    if (end < 0) continue;
    try {
      const value: unknown = JSON.parse(text.slice(start, end + 1));
      if (keep(value)) {
        out.push(value);
        from = end + 1;
      }
    } catch {
      // Not a complete JSON object at this position.
    }
  }
  return out;
}

function matchingBrace(text: string, start: number): number {
  let depth = 0;
  let inString = false;
  for (let i = start; i < text.length; i++) {
    const c = text[i];
    if (inString) {
      if (c === "\\") i++;
      else if (c === '"') inString = false;
      continue;
    }
    if (c === '"') inString = true;
    else if (c === "{") depth++;
    else if (c === "}") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

/** The HTML between `<h2 id="{id}"` and the end of its `<section>`. */
export function sectionById(html: string, id: string): string | null {
  const start = html.indexOf(`<h2 id="${id}"`);
  if (start < 0) return null;
  const end = html.indexOf("</section>", start);
  return html.slice(start, end < 0 ? undefined : end);
}

export function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
