import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const file of readdirSync('/input')) {
  const text = readFileSync('/input/' + file, 'utf8');
  writeFileSync('/output/' + file.replace('.in', '.out'), text.replace(/([^\n])([^\n])/gu, '$2$1'));
}
