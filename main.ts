// One Sentence to Grow AgentQuest — make.fun entry (program/v1, Node 22+).
// Writes one sentence, the best idea for growing AgentQuest (more badge
// mints + more daily check-ins), to /output/entry.txt. Deterministic: a
// fixed string, no clock, no network, no model calls, so every run writes
// the same bytes.
//
// The sentence was picked after scoring 20 candidates against the judge
// brief (concrete idea / buildable step / stated cause / works with the
// existing badges and check-ins / clear on one reading). See STUDY.md for
// the full list and why this one won.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one referral mechanism with a dual reward. A personal invite
// link turns every holder into a recruiter (new badge mints), and the
// double-count reward on the next check-in pulls both the referrer and the
// new holder back the next day (daily check-ins). It runs on the systems
// AgentQuest already has: badges, daily check-ins, and the 3M KONG streak
// pool that splits pro-rata by check-in days.
const ENTRY =
  "Give every badge holder a personal invite link: when a referred Agent ID holder mints their first badge, both holders' next check-in counts double toward the 3M KONG streak pool.";

// Gate guard: the sealed scorer only accepts 1-240 characters.
// Fail loudly here rather than writing an invalid entry.
if ([...ENTRY].length < 1 || [...ENTRY].length > 240) {
  throw new Error(`ENTRY is ${[...ENTRY].length} characters; must be 1-240.`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY + "\n", "utf8");

// Read-back verification: the file on disk must be exactly the entry
// plus one trailing newline (179 bytes: 178 entry chars + "\n"), and the
// entry itself must stay one line of 178 characters.
function verify(path: string): void {
  if ([...ENTRY].length !== 178) {
    throw new Error(`ENTRY must be 178 characters, got ${[...ENTRY].length}`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("ENTRY must be a single line");
  }
  const data = readFileSync(path);
  const expected = Buffer.from(ENTRY + "\n", "utf8");
  if (data.length !== 179 || !data.equals(expected)) {
    throw new Error(
      `entry.txt must be 179 bytes (ENTRY + one newline), got ${data.length}`,
    );
  }
}

verify(outFile);
