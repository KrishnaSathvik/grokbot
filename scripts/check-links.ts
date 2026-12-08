/**
 * Check outbound links in the site's data files and generated datasets.
 *
 *   npm run check:links            # every unique https link
 *   npm run check:links -- --sample 100
 *
 * Writes a report to stdout and exits non-zero when links are broken, so the
 * weekly workflow can open an issue. Hosts that refuse automated requests
 * (403/429) are reported separately and don't fail the run.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { mapLimit } from "./lib/http.ts";

const ROOT = path.join(import.meta.dirname, "..");
const DIRS = ["data", "app", "components"];
const SKIP_HOSTS = new Set(["localhost", "127.0.0.1", "schema.org", "www.w3.org"]);

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(ts|tsx|json)$/.test(name)) out.push(full);
  }
  return out;
}

const urls = new Set<string>();
for (const dir of DIRS) {
  for (const file of walk(path.join(ROOT, dir))) {
    const text = readFileSync(file, "utf8");
    // Imported datasets quote third-party URLs inside descriptions; only their link fields are links.
    const pattern = file.includes(`${path.sep}generated${path.sep}`)
      ? /"(?:url|addHref|href|repoUrl)":\s*"(https:\/\/[^"]+)"/g
      : /(https:\/\/[^\s"'`)<>\]]+)/g;
    for (const m of text.matchAll(pattern)) {
      const url = m[1].replace(/[.,;:]+$/, "");
      const after = text.slice(m.index! + m[0].length, m.index! + m[0].length + 2);
      // Skip templates ("…/plugin/<id>") and base-URL constants (const DOCS = "https://…";).
      if (after.startsWith("<") || (after === '";' && /const \w+ = "$/.test(text.slice(Math.max(0, m.index! - 40), m.index!)))) continue;
      try {
        const host = new URL(url).hostname;
        if (!SKIP_HOSTS.has(host) && !url.includes("${")) urls.add(url);
      } catch {
        // not a URL
      }
    }
  }
}

const sampleArg = process.argv.indexOf("--sample");
let list = [...urls].sort();
if (sampleArg > 0) {
  const n = Number(process.argv[sampleArg + 1] ?? 100);
  list = list.sort(() => Math.random() - 0.5).slice(0, n);
}

// Fetch each page once; check every #anchor used with it against the page's ids.
const pages = new Map<string, Set<string>>();
for (const url of list) {
  const u = new URL(url);
  const frag = decodeURIComponent(u.hash.slice(1));
  u.hash = "";
  const key = u.toString();
  if (!pages.has(key)) pages.set(key, new Set());
  if (frag) pages.get(key)!.add(frag);
}
console.log(`Checking ${pages.size} pages for ${list.length} of ${urls.size} links…`);

/** True when the HTML (or a React Server Components payload in it) declares this id. */
function hasAnchor(html: string, id: string): boolean {
  const esc = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`id=\\\\?["']${esc}\\\\?["']|\\\\?"id\\\\?":\\\\?"${esc}\\\\?"|name=["']${esc}["']`).test(html);
}

interface Result { url: string; status: number; error?: string; missing: string[] }
const results = await mapLimit([...pages.keys()], 6, async (url): Promise<Result> => {
  const anchors = [...pages.get(url)!];
  try {
    const res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(20_000), headers: { "User-Agent": "GrokBotExplainedLinkCheck/1.0" } });
    if (!res.ok) return { url, status: res.status, missing: [] };
    const html = anchors.length ? await res.text() : "";
    if (!anchors.length) await res.body?.cancel();
    return { url, status: res.status, missing: anchors.filter((a) => !hasAnchor(html, a)) };
  } catch (err) {
    return { url, status: 0, error: (err as Error).message, missing: [] };
  }
});

const broken = results.filter((r) => r.status === 0 || (r.status >= 400 && ![401, 403, 429].includes(r.status)));
const refused = results.filter((r) => [401, 403, 429].includes(r.status));
const badAnchors = results.filter((r) => r.missing.length);
for (const r of refused) console.log(`  ? ${r.status} ${r.url}`);
for (const r of broken) console.log(`  ✗ ${r.status || "ERR"} ${r.url}${r.error ? ` (${r.error})` : ""}`);
for (const r of badAnchors) for (const a of r.missing) console.log(`  # missing anchor ${r.url}#${a}`);
console.log(`${results.length - broken.length - refused.length} pages ok, ${refused.length} refused automated checks, ${broken.length} broken, ${badAnchors.reduce((n, r) => n + r.missing.length, 0)} missing anchors`);
if (broken.length || badAnchors.length) process.exitCode = 1;
