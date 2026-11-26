import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Entry for make.fun bounty "Rename the Planet" (u-motasimfuad-rename-the-planet-094b0369):
// one line (110 chars, under the 200-char gate) giving Mars a funny new name
// and the why in the same breath. Written verbatim to /output/entry.txt.
const ENTRY = "Renaming Mars to 'Elon's Backyard' — because at this point the only thing living there is his ego and a rover.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY);
