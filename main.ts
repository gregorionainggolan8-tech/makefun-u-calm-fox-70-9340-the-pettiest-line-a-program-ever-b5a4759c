import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My password manager autofilled my password, then locked me out for entering it wrong.";

// Gate guard: the bounty caps the line at 140 characters, and the gate
// refuses whitespace-only text. Fail loudly instead of writing an invalid entry.
if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line must not be empty");
}
if (LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} characters, over the 140 cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
