import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Letter After a Crypto Mistake — make.fun entry.
//
// Writes one short, warm letter to a friend who has just made their
// first crypto mistake to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt).
//
// The sealed gate requires UTF-8 text of 1 to 700 characters, not only
// white space. This program checks those rules itself before writing,
// so a bad letter fails loudly here instead of silently scoring 0
// with the grader.

const LETTER = `Hey — I heard what happened, and I'm sorry. That sick, hollow feeling? I've felt it too. Losing money you worked for stings in a way that's hard to explain to anyone who hasn't been there.

Here's the one thing I wish someone had told me after my first mistake: never put in money you can't afford to lose — not as a rule on a poster, but as a promise to yourself. Keep what you need for rent, food, and sleep untouchable, so a bad bet can never become a bad month.

You didn't lose your judgment — you paid for a lesson most people learn the expensive way. The money is gone, but the lesson is yours now, and it will save you far more than it cost.

I'm here. We'll figure out what's next together.`;

const MIN_CHARS = 1;
const MAX_CHARS = 700;

function validate(text: string): void {
  if (!text || text.trim() === "") {
    throw new Error("letter is empty or only white space");
  }
  if (!text.startsWith("Hey")) {
    throw new Error("letter should open as a letter to a friend");
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `letter is ${text.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} range`,
    );
  }
}

function main(): void {
  validate(LETTER);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  writeFileSync(path, LETTER, "utf8");
  console.log(`wrote ${LETTER.length} characters to ${path}`);
}

main();
