// Almost-Text Day — entry program (Node 22, stdlib only).
//
// One tiny invented holiday for today: a crisp name plus a one-line
// celebration anyone can actually do today, inside 140 characters.
// The joke is recognition, not scale — almost everyone has a kind
// message sitting in drafts, typed and deleted more than once, so
// the holiday asks for the smallest possible brave action: send it.
// The program writes exactly that text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Almost-Text Day: finally send the kind message you've typed, deleted, and meant three times.";

// The sealed scorer only accepts 1-140 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0. The name check
// below guards the brief itself: a holiday entry needs its name up
// front, with the celebration after the colon, not buried mid-line.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
  if (!line.includes("Day:")) {
    throw new Error("entry line must name the holiday before the colon");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
