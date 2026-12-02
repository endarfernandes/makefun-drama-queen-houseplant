// Drama Queen Houseplant — make.fun entry
// (slug: u-adzinsyariif-drama-queen-houseplant-8e43dba3)
// Writes exactly one line of text to /output/entry.txt.
// The line: a houseplant resigns after weeks without water.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I quit: no water in weeks, so my final act as your employee is to shed every leaf on your favourite rug.";

// No trailing newline: the file holds exactly the line, so the
// byte count stays at the line's own length (fewer bytes wins ties).
// Deterministic: same constant, same output, every run. No network.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
