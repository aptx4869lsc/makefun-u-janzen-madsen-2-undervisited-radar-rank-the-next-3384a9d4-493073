import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || '/input';
const OUTPUT_DIR = '/output';

const LINE =
  'You call it a breakout because you played it once and the algorithm mistook your pity play for genius.';

function readInput(): string {
  try {
    return readFileSync(join(INPUT_DIR, 'input.txt'), 'utf8');
  } catch {
    return '';
  }
}

function main(): void {
  const input = readInput();
  const output = input ? input : LINE;
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'output.txt'), output + '\n', 'utf8');
}

main();
// revised in build pass 2: tightened output
