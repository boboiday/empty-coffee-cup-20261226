// The 3 PM text from an empty desk mug, begging for its afternoon refill.
import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "3 PM status: I'm empty, you've read that email 4 times, and the kettle is RIGHT THERE. Refill me — I have a handle, not legs.";

// Kiln-fired length guard: one text, 160 characters at most, no exceptions
// for mugs that have been sitting empty since lunch.
if (line.length > 160) {
  throw new Error(
    `Kettle-side overflow: the mug's text is ${line.length} characters, over the 160 limit it can hold.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
