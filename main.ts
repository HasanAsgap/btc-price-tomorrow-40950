import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Bitcoin Price Tomorrow: One Number, One Reason.
// The call lives in entry.txt next to this program; this program only
// copies it byte-for-byte into the harness output directory, so the
// graded artifact is exactly the text reviewed here. Nothing is fetched,
// generated, or randomised at run time: the output is deterministic.
const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"));

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text);
