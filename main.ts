import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I'm late: my toddler hid my keys, then charged me one cookie to admit she'd been sitting on them.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
