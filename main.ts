// One Sentence, One Unpopular Truth entry: writes the one line to /output/entry.txt.
// Gate: 1-200 characters, exactly one sentence; the line is 99 characters (100 with trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "Most meetings exist so people can feel busy without doing the work the meeting was called to avoid.\n";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line);
