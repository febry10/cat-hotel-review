import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Turndown service is impeccable \u2014 fresh blanket, pre-warmed bed \u2014 then the staff has the nerve to sleep in it himself.";

// A one-line review: exactly one line, short enough to post anywhere.
if (LINE.includes("\n") || LINE.length > 280) {
  throw new Error(
    `entry line must be a single line of at most 280 characters (got ${LINE.length})`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
