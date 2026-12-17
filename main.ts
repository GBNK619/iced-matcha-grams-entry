import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entryText =
  "Whisk 3 g ceremonial matcha with 60 g water at 75°C until foamy, no clumps. Stir in 10 g honey or sugar syrup while warm. Fill a glass with 120 g ice, pour in 150 g cold milk, then slowly pour the matcha over the back of a spoon so it layers green on white. Tip: keep water under 80°C — hotter water turns matcha bitter; 1:20 matcha-to-water keeps it vivid, not chalky.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 500) {
    throw new Error("Entry length must be between 1 and 500 characters.");
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be blank.");
  }
  if (text.endsWith("\n") || text.endsWith("\r")) {
    throw new Error("Entry must not end with a trailing newline.");
  }
  if (text.length !== 369) {
    throw new Error("Entry must be exactly 369 characters.");
  }
  for (const amount of ["3 g", "60 g", "150 g", "120 g", "10 g"]) {
    if (!text.includes(amount)) {
      throw new Error(`Entry must include the gram amount "${amount}".`);
    }
  }
}

validate(entryText);

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR
  : join(here, "output");

mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entryText, "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== entryText) {
  throw new Error("Written entry is not byte-identical to the source text.");
}
