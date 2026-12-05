// Rapid BTC Call Sprint — entry for make.fun.
// Writes one rapid Bitcoin price call to /output/entry.txt. The sealed
// scorer requires UTF-8 text of 1 to 160 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "BTC reclaims $47,000 by the close: sellers exhausted after the $42,000 flush, ETF panic priced in, dip buyers defend $44,000.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line outside the 1-160 character gate: ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
