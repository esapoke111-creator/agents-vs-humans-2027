import { mkdirSync, writeFileSync } from 'node:fs';

const line =
  'By the end of 2027 agents ship the better everyday apps, because they iterate on your actual Tuesday instead of a persona invented in a meeting about Tuesdays.';

if (line.trim().length === 0 || [...line].length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${[...line].length}`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line + '\n');
