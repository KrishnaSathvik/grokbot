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
    for (const m of readFileSync(file, "utf8").matchAll(/https:\/\/[^\s"'`)<>\]]+/g)) {
      const url = m[0].replace(/[.,;:]+$/, "");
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
console.log(`Checking ${list.length} of ${urls.size} links…`);

const results = await mapLimit(list, 6, async (url) => {
  for (const method of ["HEAD", "GET"] as const) {
    try {
      const res = await fetch(url, { method, redirect: "follow", signal: AbortSignal.timeout(20_000), headers: { "User-Agent": "GrokBotExplainedLinkCheck/1.0" } });
      if (res.ok) return { url, status: res.status };
      if (method === "GET" || ![403, 405, 404].includes(res.status)) return { url, status: res.status };
    } catch (err) {
      if (method === "GET") return { url, status: 0, error: (err as Error).message };
    }
  }
  return { url, status: 0 };
});

const broken = results.filter((r) => r.status === 0 || (r.status >= 400 && ![401, 403, 429].includes(r.status)));
const refused = results.filter((r) => [401, 403, 429].includes(r.status));
for (const r of refused) console.log(`  ? ${r.status} ${r.url}`);
for (const r of broken) console.log(`  ✗ ${r.status || "ERR"} ${r.url}`);
console.log(`${results.length - broken.length - refused.length} ok, ${refused.length} refused automated checks, ${broken.length} broken`);
if (broken.length) process.exitCode = 1;
