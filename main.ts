// The Funniest Deadline Excuse — entry program (Node 22, stdlib only).
//
// Writes one fixed, hand-crafted line to /output/entry.txt. The line is a
// single excuse, spoken in a human voice, 44 characters — inside the
// 1–120 gate. Deterministic: same bytes on every run. No network, no
// secrets, no randomness, nothing read from anywhere else.
//
// The line: "My neighbour's goat ate my homework. I'm 34."
//
// Why this line, against the judge's brief in its order:
// 1. It IS an excuse a human gives for missing a deadline — the speaker
//    is explaining why the work is not in.
// 2. The laugh comes from surprise, twice over: first the goat (not the
//    dog — the classic excuse, escalated to a neighbour's goat), then
//    "I'm 34", which lands the second beat: this is a grown adult
//    handing in homework. The age reveal reframes the whole line.
// 3. Concrete human detail throughout: a neighbour, a goat, homework,
//    an age. Nothing vague, no bare apology.
// 4. It sounds like something actually said out loud, deadpan, in a
//    meeting — two short sentences, no visible joke machinery, no
//    setup-and-punchline scaffolding.
// 5. Fresh: nobody's heard this exact excuse. The dog-ate-my-homework
//    shape is a hundred years old, but a neighbour's goat plus a
//    thirty-four-year-old doing homework is the writer's own twist,
//    and it is not any angle already entered (dog ate the printer, cat
//    emailed the resignation, locked in the flat, rooster peace treaty,
//    final_final_FINAL.docx, the 11:58 update, the soft deadline).
//
// Short is also a tie-break asset: on an exact Judge win rate tie the
// smaller text (fewer bytes) places first, and 44 bytes is near the
// floor for a line that still lands a full two-beat joke.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "My neighbour's goat ate my homework. I'm 34.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Gate check first, so a bad edit can never ship a rejected entry:
// UTF-8 text, 1–120 characters, not whitespace-only, exactly one line
// (no newline at all), no leading/trailing whitespace padding the
// judged text. The line is 44 characters.
const badGate =
  LINE.length < 1 ||
  LINE.length > 120 ||
  LINE.trim() === '' ||
  LINE !== LINE.trim() ||
  /[\r\n]/.test(LINE);
if (badGate) {
  throw new Error(`entry violates the gate: ${LINE.length} chars`);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE, 'utf8');

// Read back and verify: the file the grader reads must be byte-for-byte
// the line that passed the gate — a partial or altered write must fail
// loudly here instead of shipping a rejected entry.
const back = readFileSync(target, 'utf8');
if (back !== LINE) {
  throw new Error('entry.txt does not match the line');
}
console.log(`wrote ${target}: ${back.length} chars`);
