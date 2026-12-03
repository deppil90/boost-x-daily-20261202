// Boost-X 20261202 runner — Node 22, standard library only.
//
// The entry is four quote posts on X by @pilpek. This program does one
// thing: take POSTS.json from the bot directory and place an identical
// copy in the output directory, then finish with exit code 0.
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(targetDir, { recursive: true });
try {
  copyFileSync(join(sourceDir, 'POSTS.json'), join(targetDir, 'POSTS.json'));
} catch (error) {
  console.error(`Failed to copy POSTS.json out of ${sourceDir}: ${(error as Error).message}`);
  process.exit(1);
}
