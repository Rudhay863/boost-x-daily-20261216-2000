// Entry program for the make.fun Boost X bounty (Node 22, standard library only).
// The scored entry is the list of X posts in POSTS.json; this program simply
// copies that file to the output directory and exits successfully. It is
// deterministic: the same POSTS.json always produces the same output bytes.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(sourceDir, "POSTS.json"), join(outputDir, "POSTS.json"));
