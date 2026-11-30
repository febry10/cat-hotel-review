import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Turndown service is impeccable \u2014 fresh blanket, pre-warmed bed \u2014 then the staff has the nerve to sleep in it himself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
