/**
 * Run every content sync in sequence, then validate everything.
 *
 *   npm run sync
 *
 * A failed or refused source leaves its last known good file in place and
 * sets a non-zero exit code; the other sources still run.
 */
import { execFileSync } from "node:child_process";
import path from "node:path";

const SCRIPTS = ["sync-bots.ts", "sync-plugins.ts", "sync-releases.ts", "sync-news.ts", "sync-community.ts", "validate-content.ts"];
let failed = 0;
for (const script of SCRIPTS) {
  console.log(`\n▶ ${script}`);
  try {
    execFileSync(process.execPath, ["--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", path.join(import.meta.dirname, script)], { stdio: "inherit" });
  } catch {
    failed++;
  }
}
if (failed) {
  console.error(`\n${failed} step(s) failed; their previous data was kept.`);
  process.exitCode = 1;
}
