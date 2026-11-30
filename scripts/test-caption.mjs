/**
 * Sanity check for the Telegram caption parser. Runs in telegram-inbox.yml
 * after build-subject-index.mjs so a data rename can never silently break
 * routing. Usage: node scripts/test-caption.mjs
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { parseCaption } from './lib/telegram-caption.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const index = JSON.parse(readFileSync(join(root, 'scripts', 'generated', 'subject-index.json'), 'utf8'));

const cases = [
  ['sem3 os 2023', { semester: 3, subjectId: 'os', year: 2023, kind: 'regular' }],
  ['s4 ds 2024 back', { semester: 4, subjectId: 'ds', year: 2024, kind: 'back' }],
  ['Semester 3 - Operating Systems - 2023', { semester: 3, subjectId: 'os', year: 2023 }],
  ['2023 sem 3 computer networks', { semester: 3, subjectId: 'cn', year: 2023 }],
  ['4th sem data structures 2024 special', { semester: 4, subjectId: 'ds', year: 2024, kind: 'special' }],
  ['sem4 ai ml 2024', { semester: 4, subjectId: 'ai-ml', year: 2024 }],
  ['sem4 aiml 2024', { semester: 4, subjectId: 'ai-ml', year: 2024 }],
  ['s3 c programming 2023', { semester: 3, subjectId: 'cprog', year: 2023 }],
  ['sem4 e-governance 2023', { semester: 4, subjectId: 'egovernance', year: 2023 }],
  ['sem3 web 2023', { semester: 3, subjectId: 'web', year: 2023 }],
  ['sem4 se 2024 back', { semester: 4, subjectId: 'se', year: 2024, kind: 'back' }],
  ['sem5 java 2024', { semester: 5, subjectId: 'java', year: 2024 }],
  ['sem6 dsml 2024 pyq', { semester: 6, subjectId: 'dsml', year: 2024 }],
  ['sem4 project management 2024', { semester: 4, subjectId: 'project-mgmt', year: 2024 }],
  ['sem4 engineering economics 2023', { semester: 4, subjectId: 'engineering-economics', year: 2023 }],
];

for (const [caption, expected] of cases) {
  const actual = parseCaption(caption, index);
  const label = JSON.stringify(caption);
  assert.equal(actual.error, undefined, `${label} should parse, got ${actual.error}`);
  for (const [key, value] of Object.entries(expected)) {
    assert.equal(actual[key], value, `${label}: ${key} should be ${value}, got ${actual[key]}`);
  }
  assert.ok(actual.shortName, `${label}: shortName missing`);
}

const failures = [
  ['', 'empty'],
  ['sem3 os', 'missing year'],
  ['os 2023', 'missing semester'],
  ['sem3 xyz 2023', 'unknown subject'],
  ['sem2 os 2023', 'unsupported semester'],
];

for (const [caption, error] of failures) {
  assert.equal(parseCaption(caption, index).error, error, `${JSON.stringify(caption)} should fail with ${error}`);
}

console.log(`[test-caption] ${cases.length} formats parse, ${failures.length} bad shapes rejected.`);
