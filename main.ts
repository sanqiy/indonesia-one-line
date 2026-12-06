import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 280;

const LINE =
  "Indonesia: sunrise over Bromo's volcanoes, smoky satay and rendang in Yogyakarta, sunset surf in Bali — 17,000 islands, one welcome so warm you'll miss your flight home on purpose.";

function validate(text: string): void {
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} characters, over the ${MAX_CHARS} limit`);
  }
}

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
validate(LINE);
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n");
