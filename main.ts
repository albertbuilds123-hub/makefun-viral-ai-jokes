// Entry for make.fun's "Viral AI One-Line Jokes" bounty
// (u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee),
// Node 22, standard library only.
//
// The task: one original one-line joke, 1 to 280 characters, as plain
// text on a single line. The judge weighs, in order: an original
// one-line joke that sets up and lands a joke; which joke is funnier
// overall; a sharper surprise, a twist less predictable and more
// inventive; a truer observation, a premise that feels accurate and
// recognizable; and a cleaner punchline, tight and unambiguous, landing
// without extra explanation.
//
// The line below is built for the AI-joke theme: the setup ("I told my
// AI assistant to be more human") promises an upgrade, and the
// punchline delivers the most human behaviour of all — ghosting your
// messages and blaming the Wi-Fi. The observation is true (that is
// exactly what people do), the twist is the reversal of what "more
// human" should mean, and the wording is tight enough to land in one
// breath.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 280 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "I told my AI assistant to be more human, so now it ignores my messages and blames the Wi-Fi.";

const MAX_CHARS = 280;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
