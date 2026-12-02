import { mkdirSync, writeFileSync } from "node:fs";

// Join the setup, response, and punchline with exactly one ASCII space.
const setup = "I rang 47 times at 6:00 sharp.";
const response = "You hit snooze 47 times.";
const punchline = "At 6:09, I took the hint and retired.";
const text = [setup, response, punchline].join(" ");

function validateEntry(entry: string): void {
  const characterCount = [...entry].length;
  if (characterCount === 0) {
    throw new Error("Entry must not be empty.");
  }
  if (characterCount > 100) {
    throw new Error("Entry must contain at most 100 characters.");
  }
  if (/[\r\n\u2028\u2029]/u.test(entry)) {
    throw new Error("Entry must be a single line.");
  }
}

validateEntry(text);
// Write the exact text, without appending a newline.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
