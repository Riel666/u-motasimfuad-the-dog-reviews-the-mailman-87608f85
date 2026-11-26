import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star. He teases me with the gate every single day, never once stays for belly rubs, and smells like every dog on the street.";

const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/entry.txt`, LINE, "utf8");
