import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const file of readdirSync('/input')) {
  const lines = readFileSync('/input/' + file, 'utf8');
  writeFileSync('/output/' + file.slice(0, -2) + 'out', lines.replace(/([^\n])([^\n])/gu, '$2$1'));
}