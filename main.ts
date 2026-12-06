// Your Alarm Clock's Resignation Letter, In One Line
// make.fun bounty u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
//
// The entry is a single line (<= 199 characters): a formal resignation from
// the clock's own voice. Grievance: six years of perfect attendance answered
// with 2,190 snoozes. Last day: 6:00 a.m. tomorrow. Handover: the owner's
// 3 a.m. anxiety, the one alarm that never asks for nine more minutes.
// The humour comes from the clock taking its job seriously, not from a
// bolted-on punchline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I resign, effective 6:00 a.m. tomorrow: six years of perfect attendance, 2,190 snoozes in reply. My shift passes to your 3 a.m. anxiety — it already wakes you and never asks for nine more minutes.";

const MAX_CHARS = 199;

if (LINE.length > MAX_CHARS) {
  throw new Error(
    `entry is ${LINE.length} characters, over the ${MAX_CHARS} limit`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back what was actually written and verify it byte-for-byte, so a
// silent write failure can never ship a different (or empty) entry.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
if (written.length > MAX_CHARS) {
  throw new Error(
    `written entry is ${written.length} characters, over the ${MAX_CHARS} limit`,
  );
}
console.log(`wrote ${LINE.length} characters to entry.txt`);
