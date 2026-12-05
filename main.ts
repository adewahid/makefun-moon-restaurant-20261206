import { mkdirSync, writeFileSync } from "node:fs";

// One-Sentence Moon Restaurant Review
// (make.fun competition u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
//
// A restaurant review of the Moon, written as one sentence by a diner who
// has just eaten there: a verdict (three stars), the atmosphere (the
// Earthrise view), a complaint (the grey-dust tasting menu tastes of pencil
// shavings, and the waiter floated away mid-order), the bill (it charges
// rent for the air), and a recommendation (book the window seat, skip the
// food). One fresh comic idea — a restaurant so committed to the lunar
// conceit that it bills you for breathing — instead of a pile of space puns.

const ENTRY =
  "Three stars \u2014 the Earthrise view is the best in the solar system, " +
  "but the grey-dust tasting menu all tastes of pencil shavings, the " +
  "waiter floated away mid-order, and the bill charges rent for the air; " +
  "book the window seat, skip the food.";

// Self-checks: the gate admits only UTF-8 text of 1 to 240 characters, and
// the brief requires exactly one sentence — refuse to write anything that
// breaks either rule. The em dash is one character; the length check counts
// characters, not bytes, matching the gate.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-240`);
}
if ((ENTRY.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
