#!/usr/bin/env node
// Copies the Barebone runtime (/_barebone/v1: the JS modules, the stylesheets and a static theme.css) into a website's
// folder, as <site>/_barebone/v1. A website ships its own copy: the launcher serves the runtime only to apps made on
// the phone. Host the site at the root of its origin so /_barebone/v1/ resolves.
// Works from the skill folder and as a single downloaded file: without the runtime beside it, it downloads it.
// Usage: node add-runtime.mjs <site-folder>
import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const base = process.env.BAREBONE_SKILL_URL ?? "https://barebone.dev/skill/barebone-app";
const runtime = join(dirname(fileURLToPath(import.meta.url)), "..", "runtime", "v1");
const site = process.argv[2];
if (!site || !statSync(site, { throwIfNoEntry: false })?.isDirectory()) {
  console.error("usage: node add-runtime.mjs <site-folder>");
  process.exit(1);
}

async function download(path) {
  const res = await fetch(`${base}/runtime/${path}`);
  if (!res.ok) throw new Error(`${res.url} answered ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

const dest = join(site, "_barebone", "v1");
if (existsSync(join(runtime, "bridge.js"))) {
  mkdirSync(dest, { recursive: true });
  cpSync(runtime, dest, { recursive: true });
} else {
  try {
    const names = JSON.parse((await download("files.json")).toString("utf8"));
    // Everything first, then write: a failed download leaves no half-written runtime.
    const files = await Promise.all(names.map(async (name) => [name, await download(`v1/${name}`)]));
    for (const [name, bytes] of files) {
      mkdirSync(dirname(join(dest, name)), { recursive: true });
      writeFileSync(join(dest, name), bytes);
    }
  } catch (e) {
    console.error(`could not download the runtime: ${e.message}`);
    process.exit(1);
  }
}
console.log(`wrote ${dest}`);
