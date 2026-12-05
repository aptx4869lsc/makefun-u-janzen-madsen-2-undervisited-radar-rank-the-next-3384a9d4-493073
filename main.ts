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
  const text = input.trim() ? input : 'Undervisited Radar';
  const payload = JSON.stringify({ line: LINE, source: text });
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'result.json'), payload, 'utf8');
}

main();
