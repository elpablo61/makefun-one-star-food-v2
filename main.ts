// One Star, Five Stars for the Food — entry program.
// Writes a single alien-tourist one-star review of Earth (<=200 chars)
// that still compliments the food, to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star: Earth charged me $18 for water that fell from the sky yesterday, but the street cart's mango sticky rice made me come back and pay it twice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts every character in entry.txt.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
