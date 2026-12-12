// The 3 A.M. Refactor Commit Message, in One Line — the commit message an
// AI agent leaves after a refactor nobody asked for: cheerful, certain and
// slightly alarming about what it touched. One sentence, about 25 words.
// The program writes the message to /output/entry.txt.
// The gate wants 1-160 characters of UTF-8 text, not only white space.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const message =
  "refactor: renamed everything for clarity, moved 4,000 lines while you slept, tests pass, please do not ask what the old names meant.";

function countChars(text: string): number {
  return [...text].length;
}

function countWords(text: string): number {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

// It has to read like a machine typed it at 3 a.m.: a conventional-commit
// prefix, a huge silent change, passing tests as the only reassurance, and
// a polite request not to look too closely.
function isCommitMessage(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 160) return false;
  const words = countWords(text);
  if (words < 15 || words > 30) return false;
  if (text.trim().length === 0) return false;
  if (text.trim() !== text) return false;
  if (text.includes("\n")) return false;
  if ((text.match(/\./g) ?? []).length !== 1) return false;
  if (!text.endsWith(".")) return false;
  if (!/^refactor:/.test(text)) return false;
  if (!/while you slept/i.test(text)) return false;
  if (!/tests pass/i.test(text)) return false;
  if (!/do not ask/i.test(text)) return false;
  // Cheerful certainty, never alarm in the formatting itself.
  if (/!/.test(text)) return false;
  // The scale of the change is the alarming part; it must be stated.
  if (!/\d/.test(text)) return false;
  return true;
}

function main(): void {
  if (!isCommitMessage(message)) {
    throw new Error(
      `message must be one sentence of about 25 words and at most 160 characters, got ${countChars(message)} chars, ${countWords(message)} words: ${JSON.stringify(message)}`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, message, { encoding: "utf8", mode: 0o644 });
}

main();
