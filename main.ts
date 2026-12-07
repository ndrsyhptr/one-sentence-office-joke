// The One-Sentence Office Joke-Off entry.
// Writes exactly one office-life joke, in a single sentence, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "I told my manager I was burned out, so he put me in charge of the Work-Life Balance initiative, and now I'm burned out with a budget.";

// The gate accepts 1..199 characters of UTF-8 text: keep the line inside it.
if (joke.length < 1 || joke.length > 199) {
  throw new Error(`entry is ${joke.length} characters, outside the gate's 1..199`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke);
