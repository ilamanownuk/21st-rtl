import fs from "node:fs";
import path from "node:path";
import type { ComponentDoc } from "@/lib/registry";

/** Reads a project file as-is, so what is shown and copied is what runs here. */
export function readSource(file: string): string {
  return fs.readFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), file), "utf8");
}

export function readPrompt(doc: ComponentDoc): string {
  return readSource(path.join("21st-prompts", doc.promptFile));
}

export type Origin = { url: string; author: string };

/**
 * The component page on 21st.dev, from the link on the prompt's first line.
 * Accepts a page link or a listing link with ?preview=/@author/components/slug.
 */
export function parseOrigin(prompt: string): Origin | undefined {
  const first = prompt.split("\n", 1)[0].trim();
  if (!first.startsWith("https://21st.dev/") || !URL.canParse(first)) return undefined;
  const url = new URL(first);
  const page = url.searchParams.get("preview") ?? url.pathname;
  const match = /^\/@([\w.-]+)\/components\/([\w.-]+)\/?$/.exec(page);
  return match ? { url: `https://21st.dev/@${match[1]}/components/${match[2]}`, author: `@${match[1]}` } : undefined;
}

/** 21st.dev's terms require a visible link to the original, so a missing one fails the build. */
export function readOrigin(doc: ComponentDoc): Origin {
  const origin = parseOrigin(readPrompt(doc));
  if (!origin) throw new Error(`21st-prompts/${doc.promptFile}: the first line must be the component's 21st.dev link`);
  return origin;
}
