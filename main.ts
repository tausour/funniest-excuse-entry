// The Funniest Excuse for Skipping a Meeting — entry for @ahao.
// The program writes one short line, the funniest excuse for skipping
// a meeting, to /output/entry.txt. The judge compares entries two at
// a time: it must really be an excuse, get the biggest laugh, sound
// like something a person would actually say, feel fresh, and land
// in one tight line. My line is deadpan and specific, with one small
// true detail from clinical work: a patient, an appointment letter,
// and an X-ray — absurd, but the kind of thing you would actually
// have to say out loud in a hospital corridor.
// It prints nothing on success and exits 0; any problem exits 1.
// The length check runs before any directory is created, so a bad
// entry leaves no output file behind.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The excuse itself: one line, 131 characters, well inside the 1-140 cap.
const ENTRY =
  "Sorry, I can't make the meeting — my patient swallowed his appointment letter, and I'm the only one who can read it from the X-ray.";

if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  console.error('entry must be 1 to 140 characters of non-blank text');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
