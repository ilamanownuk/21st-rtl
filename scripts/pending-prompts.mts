// Lists prompts in 21st-prompts/ that have no registry entry, oldest first.
// Run: node scripts/pending-prompts.mts
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { COMPONENTS } from "../lib/registry.ts";
import { parseOrigin } from "../lib/source.ts";

const DIR = "21st-prompts";
const registered = new Set(COMPONENTS.map((c) => c.promptFile));

/** When the file was added; uncommitted files sort last. */
function addedAt(file: string): number {
  const out = execFileSync("git", ["log", "--diff-filter=A", "--format=%ct", "--", `${DIR}/${file}`], { encoding: "utf8" });
  return Number(out.trim().split("\n").pop()) || Infinity;
}

const pending = fs
  .readdirSync(DIR)
  .filter((f) => f.endsWith(".md") && !registered.has(f))
  .map((file) => ({ file, addedAt: addedAt(file), origin: parseOrigin(fs.readFileSync(`${DIR}/${file}`, "utf8")) }))
  .sort((a, b) => (a.addedAt === b.addedAt ? a.file.localeCompare(b.file) : a.addedAt - b.addedAt));

for (const { file, origin } of pending) {
  console.log(`${origin ? "READY" : "NO_LINK"}\t${file}\t${origin?.url ?? "first line must be the 21st.dev component link"}`);
}
if (!pending.length) console.log("NONE");
