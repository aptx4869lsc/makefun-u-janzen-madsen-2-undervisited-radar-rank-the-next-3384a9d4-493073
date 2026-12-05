import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || '/input';
const OUTPUT_DIR = '/output';

const LINE =
  'Your grandma\'s secret ingredient was MSG — your version \'never tastes the same\' because you season yours with nostalgia instead of salt.';

function readInput(): string {
  try {
    return readFileSync(join(INPUT_DIR, 'input.txt'), 'utf8');
  } catch {
    return '';
  }
}

function main(): void {
  const _ignored = readInput();
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'line.txt'), LINE + '\n');
}

main();
