// The Funniest One-Line Excuse for Forgetting a Birthday (max 200 chars).
// Candidates weighed: three reminders eaten by a phone update, a leap
// year mix-up, celebrating the half-birthday by mistake. The winner is
// remembering too early and eating the evidence: human, specific, and
// the panic at the end is the turn.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const text =
  "I didn't forget your birthday — I remembered it so hard last Tuesday that I bought you a cake, ate it alone, and panicked.";

function check(line: string): void {
  const length = [...line].length;
  if (length === 0) throw new Error("text is empty, needs 1 to 200 chars");
  if (length > 200) {
    throw new Error(`text is ${length} chars, ${length - 200} over the 200 cap`);
  }
  if (/[\r\n]/.test(line)) throw new Error("text must stay on one line (no CR or LF)");
  // Reject other control characters the gate would count but readers can't see.
  const control = [...line].find((ch) => ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f);
  if (control) {
    throw new Error(
      `text contains control character U+${control.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}`,
    );
  }
  if (line.trim() !== line) throw new Error("text must not have surrounding space");
  if (!line.endsWith(".")) throw new Error("excuse should end as a finished sentence");
}

check(text);

let destination = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(destination, text, "utf8");
} catch {
  destination = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, text, "utf8");
}
const words = text.split(/\s+/).length;
console.log(`birthday excuse (${[...text].length}/200 chars, ${words} words) written to ${destination}`);
