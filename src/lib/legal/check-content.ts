/**
 * Build-time check of the legal documents, run by `bun run build` through the "prebuild" script
 * (Vite doesn't execute modules while building, so a bad document would otherwise only fail when
 * the server loads it). Uses the same parser as the site: bun src/lib/legal/check-content.ts
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { buildLegalDocuments } from "./markdown";

const directory = join(import.meta.dirname, "..", "..", "content", "legal");

try {
  const sources: Record<string, string> = {};
  for (const name of readdirSync(directory)) {
    if (name.endsWith(".md"))
      sources[join(directory, name)] = readFileSync(join(directory, name), "utf8");
  }
  const documents = buildLegalDocuments(sources);
  console.log(`[legal content] ${documents.length} documents OK`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
