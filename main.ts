// Entrypoint for the make.fun grandma one-liner bounty: writes
// Grandma's text message to /output/entry.txt, where the gate
// (1-120 characters) and the pairwise judge read it.
import { mkdirSync, writeFileSync } from "node:fs";

// Tightened from the first draft (128 characters, over the gate):
// dropping "starts" and "to you" brings it to 112, so the whispering
// tea and Grandma's good manners land in a single breath.
const text =
  "Sweetheart, I dropped my hearing aids in the sugar bowl again, so if your tea whispers, be polite and answer it.";

// Normalize to exactly one line with a single trailing newline so the
// gate's character count is deterministic on every run.
const entry = text.replace(/\s+/g, " ").trim() + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
