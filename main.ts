// The One-Sentence Office Joke-Off entry.
// Writes exactly one office-life joke, in a single sentence, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "I told my manager I was burned out, so he put me in charge of the Work-Life Balance initiative, and now I'm burned out with a budget.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke);
