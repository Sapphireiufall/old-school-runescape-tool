// old-school-runescape-tool — state dump (k678-22b039)
import fs from "node:fs";

const TOPICS = ["core", "utils", "misc"];

export function present(file) {
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  return Object.fromEntries(TOPICS.map((t) => [t, Boolean(data[t])]));
}

console.table(present(process.argv[2] ?? "flags.json"));
// p44z-1f02
