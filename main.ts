// Pitch the 1 kg High-Protein Pizza — a make.fun bounty entry.
//
// Writes one short pitch for a 1 kg high-protein pizza to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
//
// Gate (from the competition kit): entry.txt must be UTF-8 text of
// 1 to 600 characters, not only white space. This program enforces
// that before writing anything.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "A full 1 kg of pizza. Zero guilt. The crust is 300 g Greek yoghurt kneaded " +
  "with 250 g self-raising flour — crisp at the edges, chewy in the middle. " +
  "Then rich tomato sauce, 200 g of low-fat mozzarella melted into golden " +
  "pools, and 250 g of seasoned chicken breast with turkey pepperoni on top. " +
  "The whole kilo carries over 130 g of protein, about 30 g a slice, and it " +
  "bakes in a normal home oven in 15 minutes from shop-bought ingredients. " +
  "Same pizza night, same cheese pull, same second slice — just a pizza " +
  "that works as hard as you do. Bake it tonight.";

// The gate counts characters (not bytes), so measure the same way.
const MAX_CHARS = 600;

function main(): void {
  const trimmed = PITCH.trim();

  if (trimmed.length === 0) {
    throw new Error("pitch is empty");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(
      `pitch is ${trimmed.length} characters, over the ${MAX_CHARS}-character gate`,
    );
  }
  // The pitch must stay on subject: a 1 kg high-protein pizza, not
  // any other dish. Fail loudly rather than write an off-topic entry.
  const lower = trimmed.toLowerCase();
  for (const must of ["1 kg", "pizza", "protein"]) {
    if (!lower.includes(must)) {
      throw new Error(`pitch is missing required subject word: ${must}`);
    }
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Write exactly the pitch: no trailing newline, so the file the
  // judge reads is byte-for-byte the text above.
  writeFileSync(outPath, trimmed, "utf8");
  const bytes = Buffer.byteLength(trimmed, "utf8");
  console.log(
    `wrote ${trimmed.length} characters (${bytes} bytes) to ${outPath}`,
  );
}

main();
