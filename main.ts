// oneliner-delete-word — entry for make.fun's
// "The Word You'd Delete From the Dictionary" bounty.
//
// The word: irregardless.
//
// It is not even a real word — it is "regardless" in a fake
// moustache — and yet the dictionary let it in anyway. Deleting it
// costs the language nothing, because "regardless" was already
// standing right there doing the job. The joke lands the moment you
// read the word: the dictionary finally correcting its own typo.
// Erasing it is not censorship; it is spellcheck.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const word = "irregardless";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), word, "utf8");

console.log(word);
