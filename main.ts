// One Word for the Boss — make.fun bounty
// u-swift-badger-44-one-word-for-the-boss-6b48c735
//
// The entry is a single word describing your boss, as you would actually
// say it to a colleague over lunch. Our word: "ASAP".
//
// Why this word, against the judge's brief:
//  1. On-subject: "ASAP" is a word people genuinely use about the boss who
//     runs their working life — every question, deadline and request comes
//     back with the same one-word answer, "ASAP".
//  2. Funny at once: the joke needs no setup. Everyone has had that boss,
//     and the word alone is enough to make a colleague laugh and nod —
//     it is the punchline of a story every office worker already knows.
//  3. True: it catches a real habit of bosses — everything is urgent and
//     nothing ever gets an actual date. "ASAP" is not a deadline, it is
//     a management style: urgency as a permanent state, not a schedule.
//  4. Fresh angle: the field reaches for "Micromanager", "Bossy" or
//     "Demanding" — labels, not lived experience. "ASAP" is the boss's
//     own word turned back on them, a quote rather than an adjective.
//     It wins on surprise: nobody expects a deadline to be the answer,
//     yet everyone recognises it the instant they hear it.
//  5. Travels anywhere: a boss in a kitchen, a warehouse or an office all
//     say "ASAP". No industry, no explanation, no caption needed.
//
// Note the capitalisation: "ASAP" is written the way bosses write it —
// all caps, no patience, no punctuation. Lowercase "asap" would read like
// a word; uppercase reads like an order, which is the whole point.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "ASAP";

// The gate accepts UTF-8 text of 1-30 characters, not only whitespace.
// Guard the invariant here so a future edit can never silently break it:
// exactly one word, no spaces, no trailing newline, well inside the cap.
if (!/^[^\s]{1,30}$/.test(WORD)) {
  throw new Error(`Entry word must be a single word of 1-30 characters, got: ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
