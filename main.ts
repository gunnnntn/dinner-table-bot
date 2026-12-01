// The Dinner Table Argument Line — program/v1 entrypoint (Node 22.18+).
// Writes one single-line unpopular food opinion to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "Baked potato skin is the whole point; the inside is just hot packing material for butter.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
