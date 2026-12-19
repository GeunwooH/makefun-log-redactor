import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const redact = (text) =>
  text
    .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
    .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');

let files;
try {
  files = readdirSync('/input').filter((f) => f.endsWith('.in'));
} catch {
  files = null;
}

if (files) {
  for (const f of files) {
    const text = readFileSync('/input/' + f, 'utf8');
    writeFileSync('/output/' + f.slice(0, -3) + '.out', redact(text));
  }
} else {
  process.stdout.write(redact(readFileSync(0, 'utf8')));
}
