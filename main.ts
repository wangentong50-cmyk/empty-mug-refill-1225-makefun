import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "hey, it's your mug. it's 3 PM, i've been empty since 11, and i've read this spreadsheet twice. one refill and i'll stop judging your tabs.";

if (entry.length < 1 || entry.length > 159) {
  throw new Error(`entry must be 1-159 characters, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (!entry.includes("mug") || !entry.includes("3 PM") || !entry.includes("refill")) {
  throw new Error("entry must mention the mug, 3 PM, and a refill");
}
if (!entry.includes("empty")) {
  throw new Error("entry must make clear the mug is empty");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
