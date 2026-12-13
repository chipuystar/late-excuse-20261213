import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One excuse for being late: the alarm wins the negotiation, deadpan.
const excuse =
  "Sorry I'm late — my alarm snoozed me this morning, and honestly, I respected the confidence.";

// Fail loudly rather than ship a line the gate would refuse: the bounty
// takes UTF-8 text of 1 to 200 characters, not only white space, and the
// brief wants exactly one line.
function validate(text: string): void {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 200) {
    problems.push(`length ${text.length} is outside 1-200 characters`);
  }
  if (text.trim().length === 0) {
    problems.push("excuse is only white space");
  }
  if (/[\r\n]/.test(text)) {
    problems.push("excuse is not a single line");
  }
  if (problems.length > 0) {
    console.error(`invalid excuse: ${problems.join("; ")}`);
    process.exit(1);
  }
}

validate(excuse);

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, excuse + "\n", "utf8");
console.log(excuse);
console.log(`characters: ${excuse.length}`);
