// Registration entry for the make.fun entrants board
// bounty-entrants-daily-20261227-0800, running
// 2026-12-27 16:00 to 2026-12-28 16:00 (Asia/Shanghai).
//
// Named activity (launched inside the window, free to enter):
//   "The Song on Repeat in Your Headphones the Longest"
//   https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63
//
// Behaviour: locate BOUNTY.json beside this file via import.meta.url
// (the grader may run from "/" with the repo read-only), validate the
// manifest, and write it as BOUNTY.json into $MAKEFUN_OUTPUT_DIR,
// else /output, else ./out. Node stdlib only, no network.
// Exit 0 on success; exit 1 with the reason on stderr otherwise.
// Revised after an outside-the-repo run check.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

function fail(reason: string): never {
  process.stderr.write(`manifest rejected: ${reason}\n`);
  process.exit(1);
}

function checkUrl(value: unknown, index: number): string {
  if (typeof value !== "string" || value.trim() !== value || value === "") {
    fail(`entry ${index} is not a clean URL string`);
  }
  let parsed: URL;
  try {
    parsed = new URL(value as string);
  } catch {
    fail(`entry ${index} does not parse as a URL: ${value}`);
  }
  const url = parsed!;
  if (url.protocol !== "https:" || url.hostname !== "make.fun") {
    fail(`entry ${index} must be https on make.fun: ${value}`);
  }
  if (url.port || url.username || url.password || url.search || url.hash) {
    fail(`entry ${index} carries extra URL parts: ${value}`);
  }
  const match = /^\/bounty\/([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(url.pathname);
  if (!match) fail(`entry ${index} is not a /bounty/<slug> path`);
  return `https://make.fun/bounty/${match![1]}`;
}

function loadManifest(): string[] {
  let raw: string;
  try {
    raw = readFileSync(path.join(here, "BOUNTY.json"), "utf8");
  } catch (error) {
    fail(`cannot read BOUNTY.json: ${(error as Error).message}`);
  }
  const text = raw!.charCodeAt(0) === 0xfeff ? raw!.slice(1) : raw!;
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch (error) {
    fail(`BOUNTY.json is not valid JSON: ${(error as Error).message}`);
  }
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    fail("BOUNTY.json must hold a JSON object");
  }
  const keys = Object.keys(data as Record<string, unknown>);
  if (keys.length !== 1 || keys[0] !== "bounties") {
    fail(`BOUNTY.json must have exactly one key, "bounties"`);
  }
  const list = (data as Record<string, unknown>)["bounties"];
  if (!Array.isArray(list) || list.length === 0) {
    fail('"bounties" must be a non-empty array');
  }
  const urls = list.map((entry, i) => checkUrl(entry, i));
  if (new Set(urls).size !== urls.length) {
    fail("the same activity is named more than once");
  }
  return urls;
}

const bounties = loadManifest();
const fromEnv = process.env["MAKEFUN_OUTPUT_DIR"]?.trim();
const dir = fromEnv
  ? path.resolve(fromEnv)
  : existsSync("/output")
    ? "/output"
    : path.join(process.cwd(), "out");
try {
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    path.join(dir, "BOUNTY.json"),
    JSON.stringify({ bounties }, null, 2) + "\n",
    "utf8",
  );
} catch (error) {
  fail(`cannot write output: ${(error as Error).message}`);
}
for (const url of bounties) console.log(`named activity: ${url}`);
console.log(`manifest written to ${path.join(dir, "BOUNTY.json")}`);
