// Entrant manifest courier: check the local list, then place a copy
// where the runner expects to collect it.

import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const hereFolder = path.dirname(fileURLToPath(import.meta.url));
const manifestSource = path.join(hereFolder, "BOUNTY.json");
// Slugs are lowercase words joined by hyphens, sometimes ending in a short hash.
const bountyPattern = /^https:\/\/make\.fun\/bounty\/[a-z0-9]+(?:-[a-z0-9]+)*$/;

function complain(reason) {
  console.error(`manifest courier stopped: ${reason}`);
  process.exit(1);
}

async function folderIsPresent(candidate) {
  try {
    return (await stat(candidate)).isDirectory();
  } catch {
    return false;
  }
}

async function chooseDropFolder() {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (configured) return configured;
  if (await folderIsPresent("/output")) return "/output";
  return path.resolve("out");
}

async function runCourier() {
  let rawText;
  try {
    rawText = await readFile(manifestSource, "utf8");
  } catch (err) {
    complain(`cannot read BOUNTY.json beside main.ts (${err.message})`);
  }

  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch (err) {
    complain(`BOUNTY.json is not valid JSON (${err.message})`);
  }

  const entries = parsed?.bounties;
  if (!Array.isArray(entries) || entries.length === 0) {
    complain('"bounties" must be a non-empty array');
  }

  const seenOnce = new Set();
  for (const entry of entries) {
    if (typeof entry !== "string" || !bountyPattern.test(entry)) {
      complain(`each bounty must look like https://make.fun/bounty/<slug>; got ${JSON.stringify(entry)}`);
    }
    if (seenOnce.has(entry)) {
      complain(`duplicate bounty entry: ${entry}`);
    }
    seenOnce.add(entry);
  }

  const dropFolder = await chooseDropFolder();
  try {
    await mkdir(dropFolder, { recursive: true });
    const payload = `${JSON.stringify({ bounties: entries }, null, 2)}\n`;
    await writeFile(path.join(dropFolder, "BOUNTY.json"), payload, "utf8");
  } catch (err) {
    complain(`cannot write BOUNTY.json into ${dropFolder} (${err.message})`);
  }
}

runCourier().catch((err) => complain(err?.message ?? String(err)));
