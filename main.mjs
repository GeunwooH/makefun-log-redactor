import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

// The three patterns from the brief, applied in order on the whole text:
// keys first, then emails on the already-keyed text, then cards on what is left.
const redact = (text) =>
  text
    .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
    .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');

// Grading mounts /input and /output; the local grader names them in these variables.
const inDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

let files = [];
try {
  files = readdirSync(inDir).filter((f) => f.endsWith('.in'));
} catch {
  // No input directory: the listing's sample check pipes stdin instead.
}

if (files.length > 0) {
  for (const f of files) {
    const text = readFileSync(inDir + '/' + f, 'utf8');
    writeFileSync(outDir + '/' + f.slice(0, -3) + '.out', redact(text));
  }
} else {
  process.stdout.write(redact(readFileSync(0, 'utf8')));
}
