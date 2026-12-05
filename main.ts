import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Bitcoin Price Tomorrow: One Number, One Reason.
// The call lives in entry.txt next to this program; this program only
// copies it byte-for-byte into the harness output directory, so the
// graded artifact is exactly the text reviewed here. Nothing is fetched,
// generated, or randomised at run time: the output is deterministic.
//
// The gate requires UTF-8 text of 1 to 280 characters, so the program
// refuses to write anything outside that range instead of silently
// producing an entry the scorer would reject.
const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"));
const chars = text.toString("utf8").trim().length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry.txt is ${chars} characters; the gate needs 1-280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text);
