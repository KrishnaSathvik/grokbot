/**
 * Writes `data/generated/<id>.json` safely:
 *
 * - validates the new records first;
 * - refuses a suspicious shrink (default: fewer than 80% of the previous
 *   count), which usually means the source page changed shape, not that
 *   most of the catalogue vanished;
 * - on any refusal, leaves the last known good file untouched and reports why;
 * - bumps `updatedAt` only when the records actually changed, so a daily sync
 *   that finds nothing new produces no diff beyond `checkedAt`.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { Dataset } from "../../lib/content/generated-types.ts";

export const GENERATED_DIR = path.join(import.meta.dirname, "..", "..", "data", "generated");

export interface WriteOptions<T> {
  id: string;
  source: Dataset<T>["source"];
  items: T[];
  validate: (items: T[]) => string[];
  /** Refuse when the new count is below this share of the previous one. */
  minRatio?: number;
  /** Refuse when there are fewer than this many records. */
  minCount?: number;
  now?: Date;
}

export type WriteResult =
  | { status: "unchanged" | "updated" | "created"; count: number; previousCount: number }
  | { status: "refused"; reasons: string[]; count: number; previousCount: number };

export function hashItems(items: unknown[]): string {
  return createHash("sha256").update(JSON.stringify(items)).digest("hex");
}

export function readDataset<T>(id: string): Dataset<T> | null {
  const file = path.join(GENERATED_DIR, `${id}.json`);
  if (!existsSync(file)) return null;
  return JSON.parse(readFileSync(file, "utf8")) as Dataset<T>;
}

export function writeDataset<T>(opts: WriteOptions<T>): WriteResult {
  const { id, source, items, validate, minRatio = 0.8, minCount = 1, now = new Date() } = opts;
  const previous = readDataset<T>(id);
  const previousCount = previous?.count ?? 0;
  const reasons = validate(items);
  if (items.length < minCount) reasons.push(`only ${items.length} records (minimum ${minCount})`);
  if (previous && items.length < Math.floor(previousCount * minRatio)) {
    reasons.push(`count dropped from ${previousCount} to ${items.length} (below ${Math.round(minRatio * 100)}%)`);
  }
  if (reasons.length > 0) return { status: "refused", reasons, count: items.length, previousCount };

  const hash = hashItems(items);
  const stamp = now.toISOString();
  const changed = previous?.hash !== hash;
  const dataset: Dataset<T> = {
    id,
    source,
    updatedAt: changed || !previous ? stamp : previous.updatedAt,
    checkedAt: stamp,
    hash,
    count: items.length,
    items,
  };
  writeFileSync(path.join(GENERATED_DIR, `${id}.json`), `${JSON.stringify(dataset, null, 2)}\n`);
  return { status: !previous ? "created" : changed ? "updated" : "unchanged", count: items.length, previousCount };
}

/** Print a one-line summary and set a failing exit code on refusal. */
export function report(id: string, result: WriteResult): void {
  if (result.status === "refused") {
    console.error(`✗ ${id}: refused, kept last known good (${result.previousCount} records)`);
    for (const r of result.reasons.slice(0, 20)) console.error(`    - ${r}`);
    process.exitCode = 1;
    return;
  }
  const delta = result.count - result.previousCount;
  console.log(`✓ ${id}: ${result.status}, ${result.count} records${delta ? ` (${delta > 0 ? "+" : ""}${delta})` : ""}`);
}
