import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'd spend my last $100 on a proper dinner for my whole family — because if this is the last of it, I'd rather feed the people I love once, together, than stretch it into a lonely week of instant noodles.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", line + "\n", "utf8");
