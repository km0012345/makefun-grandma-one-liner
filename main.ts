// Entrypoint for the make.fun grandma one-liner bounty: writes
// Grandma's text message to /output/entry.txt, where the gate
// (1-120 characters) and the pairwise judge read it.
import { mkdirSync, writeFileSync } from "node:fs";

// First draft: the hearing aids in the sugar bowl set up a whispering
// cup of tea, and Grandma's good manners deliver the punchline.
const text =
  "Sweetheart, I dropped my hearing aids in the sugar bowl again, so if your tea starts whispering to you, be polite and answer it.";

// Normalize to exactly one line with a single trailing newline so the
// gate's character count is deterministic on every run.
const entry = text.replace(/\s+/g, " ").trim() + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
