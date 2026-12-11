// old-school-runescape-tool — state dump (k678-22b039)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[k678-22b039]", list.join(", ")));
// zc5j-f56e
