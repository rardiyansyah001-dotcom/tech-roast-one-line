// One-Line Tech Roast — v2
// Writes a single roast line to /output/entry.txt (1-160 chars, no trailing newline).
// v2: software-update roast — the update is the butt of the joke, not the user.
import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";

const LINE =
  "The update fixed twelve bugs I never noticed and introduced one I now notice every day.";

const chars = [...LINE].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry must be 1-160 chars, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\n\r]/.test(LINE)) {
  throw new Error("entry must be a single line: no newline characters allowed");
}

// The judge tie-break favours fewer bytes, so guard the byte length too:
// a multi-byte character could pass the char gate while blowing the byte budget.
const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes > 160) {
  throw new Error(`entry must be at most 160 bytes, got ${bytes}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);

// Read-back self-check: the file must hold exactly the line, byte-identical.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt does not match the line");
}
console.log(`wrote /output/entry.txt (${chars} chars)`);
