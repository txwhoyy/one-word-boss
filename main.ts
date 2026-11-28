// Entry for the make.fun bounty "One Word for the Boss".
//
// The brief asks for one word about your boss, judged on whether it is
// funny, true and fresh. The word we enter is ASAP — the answer every boss
// gives to every question about when something will be done. It is funny
// because the recognition is instant, true because bosses really do answer
// in deadlines instead of dates, and fresh because it quotes the boss
// instead of labelling them. Four letters, all caps, no date attached.
//
// This program writes that single word, and nothing else, to the file the
// grader reads. No trailing newline: the word itself is the whole entry.
// The capitals matter as much as the letters. Lowercase "asap" would read
// like an ordinary word; uppercase ASAP reads like an order barked across
// an office, which is exactly how the boss in question delivers it.

import { mkdirSync as makeDirectory, writeFileSync as saveFile } from "node:fs";

const entryWord = "ASAP";
const looksLikeOneWord = (candidate: string): boolean =>
  candidate.length > 0 && candidate.length <= 30 && !/\s/.test(candidate);

if (!looksLikeOneWord(entryWord)) { throw new Error(`Entry word must be a single word of 1-30 characters with no spaces, got: ${JSON.stringify(entryWord)}`); }

makeDirectory("/output", { recursive: true });
saveFile("/output/entry.txt", entryWord, "utf8");
